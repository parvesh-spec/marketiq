import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { insertChannelSchema, insertPixelSettingsSchema } from "@shared/schema";
import multer from "multer";
import { join } from "path";
import express from 'express';
import { mkdir } from 'fs/promises';
import { cache } from "./db";
import { eq } from "drizzle-orm";
import compression from "compression";

// Configure multer for memory storage
const upload = multer({ storage: multer.memoryStorage() });

// Serve static files from uploads directory
const uploadsPath = join(process.cwd(), 'uploads');

export async function registerRoutes(app: Express): Promise<Server> {
  // Enable compression for all routes
  app.use(compression());

  setupAuth(app);

  // Serve uploaded files with aggressive caching
  app.use('/uploads', express.static(uploadsPath, {
    maxAge: '7d', // Cache for 7 days
    etag: true,
    lastModified: true,
    immutable: true // Indicates the file will never change
  }));

  // Create uploads directory if it doesn't exist
  const uploadsDir = join(process.cwd(), 'uploads', 'logos');
  await mkdir(uploadsDir, { recursive: true }).catch(err => {
    console.error('Error creating uploads directory:', err);
  });

  // User management routes
  app.get("/api/users", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    if (req.user.role !== "admin") return res.sendStatus(403);

    const users = await storage.getUsers();
    res.json(users);
  });

  app.post("/api/users/:id/role", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    if (req.user.role !== "admin") return res.sendStatus(403);

    const { role } = req.body;
    if (!role || !["admin", "employee"].includes(role)) {
      return res.status(400).json({ error: "Invalid role" });
    }

    try {
      const user = await storage.updateUserRole(parseInt(req.params.id), role);
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: String(error) });
    }
  });

  // Pixel settings routes
  app.get("/api/pixel-settings", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const settings = await storage.getPixelSettings(req.user.id);
    res.json(settings);
  });

  app.post("/api/pixel-settings", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);

    try {
      const settingsData = insertPixelSettingsSchema.parse(req.body);
      const existingSettings = await storage.getPixelSettings(req.user.id);

      let settings;
      if (existingSettings) {
        settings = await storage.updatePixelSettings(req.user.id, settingsData);
      } else {
        settings = await storage.createPixelSettings(settingsData, req.user.id);
      }

      res.json(settings);
    } catch (error) {
      console.error('Pixel settings error:', error);
      res.status(400).json({ error: String(error) });
    }
  });

  // Channel management routes
  app.post("/api/channels", upload.single('logo'), async (req, res) => {
    if (!req.isAuthenticated()) {
      console.log('❌ User not authenticated');
      return res.sendStatus(401);
    }
    if (!req.file) {
      console.log('❌ Logo file missing');
      return res.status(400).json({ error: "Logo file is required" });
    }

    try {
      // Enhanced auth debugging
      console.log('\n=== Channel Creation Auth Debug ===');
      console.log('✅ User authenticated:', req.isAuthenticated());
      console.log('User ID:', req.user?.id);
      console.log('User role:', req.user?.role);
      console.log('Session ID:', req.sessionID);
      console.log('Session data:', req.session);

      // Validate user exists
      const user = await storage.getUser(req.user.id);
      if (!user) {
        console.log('❌ User not found in database:', req.user.id);
        return res.status(401).json({ error: "User not found" });
      }
      console.log('✅ User found:', { id: user.id, role: user.role });

      // Debug log request data
      console.log('\n=== Channel Creation Request Debug ===');
      console.log('Form data:', {
        template: req.body.template,
        name: req.body.name,
        subscribers: req.body.subscribers,
        invite_link: req.body.invite_link
      });

      // Validate template
      if (!req.body.template) {
        console.error('❌ Template missing in request');
        throw new Error("Template is required");
      }

      // Parse and validate channel data
      const channelData = insertChannelSchema.parse({
        name: req.body.name,
        nickname: req.body.nickname || undefined,
        subscribers: parseInt(req.body.subscribers),
        invite_link: req.body.invite_link,
        description: req.body.description || undefined,
        custom_pixel_id: req.body.custom_pixel_id || undefined,
        custom_access_token: req.body.custom_access_token || undefined,
        template: req.body.template
      });

      console.log('✅ Validated channel data:', {
        ...channelData,
        template: channelData.template,
        userId: user.id
      });

      const channel = await storage.createChannel(channelData, user.id, req.file);
      console.log('✅ Channel created:', {
        id: channel.id,
        name: channel.name,
        template: channel.template
      });

      res.status(201).json(channel);
    } catch (error) {
      console.error('❌ Channel creation error:', {
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
        userId: req.user?.id,
        sessionId: req.sessionID,
        session: req.session
      });
      res.status(400).json({ error: String(error) });
    }
  });

  app.get("/api/channels", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const channels = await storage.getUserChannels(req.user.id);
    res.json(channels);
  });

  app.get("/api/channels/:uuid", async (req, res) => {
    const cacheKey = `channel_${req.params.uuid}`;
    const cachedChannel = cache.get(cacheKey);

    // Generate ETag based on channel data
    const generateETag = (channel: any) => {
      return `"${channel.id}-${channel.updatedAt || Date.now()}"`;
    };

    if (cachedChannel) {
      const etag = generateETag(cachedChannel);
      res.set('ETag', etag);

      // Check if client cache is still valid
      if (req.headers['if-none-match'] === etag) {
        return res.status(304).end();
      }

      res.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=600');
      return res.json(cachedChannel);
    }

    const channel = await storage.getChannel(req.params.uuid);
    if (!channel) return res.sendStatus(404);

    // Cache for 5 minutes
    cache.set(cacheKey, channel);

    const etag = generateETag(channel);
    res.set('ETag', etag);
    res.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=600');
    res.json(channel);
  });

  // Add DELETE endpoint for channels
  app.delete("/api/channels/:id", async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.sendStatus(401);
    }

    const channelId = parseInt(req.params.id);
    if (isNaN(channelId)) {
      return res.status(400).json({ error: "Invalid channel ID" });
    }

    try {
      await storage.deleteChannel(channelId);
      res.sendStatus(200);
    } catch (error) {
      console.error('Error deleting channel:', error);
      res.status(500).json({ error: String(error) });
    }
  });

  // Track subscribe events with channel-specific or user's default pixel settings
  app.post("/api/channels/:uuid/track-subscribe", async (req, res) => {
    try {
      console.log('\n=== Server-Side Event Tracking ===');
      console.log('Tracking channel contact event for:', req.params.uuid);

      const channel = await storage.getChannel(req.params.uuid);
      if (!channel) {
        console.error('❌ Channel not found:', req.params.uuid);
        return res.status(404).json({ error: 'Channel not found' });
      }

      console.log('✅ Found channel:', {
        name: channel.name,
        user_id: channel.user_id,
        uuid: channel.uuid
      });

      // Default pixel ID and access token
      const defaultPixelId = '520700944254644';
      const defaultAccessToken = process.env.FACEBOOK_ACCESS_TOKEN;

      // Use channel-specific pixel settings if available, otherwise use default
      const pixelId = channel.custom_pixel_id || defaultPixelId;
      let accessToken = channel.custom_access_token;

      console.log('Using pixel ID:', pixelId);

      // If no custom access token, try user's default settings
      if (!accessToken) {
        console.log('No custom access token, checking user settings...');
        const pixelSettings = await storage.getPixelSettings(channel.user_id);
        if (pixelSettings) {
          console.log('Using pixel settings from user');
          accessToken = pixelSettings.accessToken;
        } else {
          console.log('Using default access token');
          accessToken = defaultAccessToken;
        }
      }

      if (!accessToken) {
        console.error('❌ No access token available');
        return res.status(500).json({ error: 'Pixel settings not configured' });
      }

      // Safe cookie access with fallbacks
      const cookies = req.cookies || {};
      const userAgent = req.headers['user-agent'] || '';
      const clientIp = req.ip || req.connection.remoteAddress || '';
      const referer = req.headers.referer || '';

      // Prepare event data with optional cookie values
      const userData = {
        client_ip_address: clientIp,
        client_user_agent: userAgent,
      };

      // Only add cookie values if they exist
      if (cookies._fbp) {
        userData.fbp = cookies._fbp;
      }
      if (cookies._fbc) {
        userData.fbc = cookies._fbc;
      }

      const eventData = {
        data: [{
          event_name: 'Contact',
          event_time: Math.floor(Date.now() / 1000),
          action_source: 'website',
          event_source_url: referer,
          user_data: userData,
          custom_data: {
            content_name: channel.name,
            content_type: 'channel',
            content_ids: [channel.uuid]
          }
        }]
      };

      console.log('📤 Sending event to Facebook:', {
        pixelId,
        eventData
      });

      const response = await fetch(`https://graph.facebook.com/v18.0/${pixelId}/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(eventData)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Facebook API Error:', {
          status: response.status,
          statusText: response.statusText,
          error: errorText
        });
        return res.status(500).json({
          error: 'Failed to track event',
          details: errorText
        });
      }

      const responseData = await response.json();
      console.log('✅ Facebook API Response:', responseData);

      // Add debug information to response
      res.json({
        success: true,
        debug: {
          pixelId,
          eventName: 'Contact',
          channelName: channel.name,
          timestamp: new Date().toISOString()
        }
      });
    } catch (error) {
      console.error('❌ Error tracking event:', error);
      res.status(500).json({
        error: 'Internal server error',
        message: error instanceof Error ? error.message : String(error)
      });
    }
  });

  // Add PATCH endpoint for channels
  app.patch("/api/channels/:id", upload.single('logo'), async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.sendStatus(401);
    }

    const channelId = parseInt(req.params.id);
    if (isNaN(channelId)) {
      return res.status(400).json({ error: "Invalid channel ID" });
    }

    try {
      const updatedChannel = await storage.updateChannel(channelId, req.body, req.file);

      // Clear the cache for this channel
      const channel = await storage.getChannel(updatedChannel.uuid);
      if (channel) {
        cache.del(`channel_${channel.uuid}`);
      }

      res.json(updatedChannel);
    } catch (error) {
      console.error('Error updating channel:', error);
      res.status(500).json({ error: String(error) });
    }
  });


  // Create http server and return it
  const httpServer = createServer(app);
  return httpServer;
}