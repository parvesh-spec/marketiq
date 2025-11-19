import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth, hashPassword } from "./auth";
import { storage } from "./storage";
import { insertChannelSchema, insertPixelSettingsSchema, updateUserSettingsSchema } from "@shared/schema";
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

  // Add shutdown endpoint (protected)
  app.post("/api/_internal/shutdown", (req, res) => {
    const shutdownSecret = process.env.SHUTDOWN_SECRET || "development-shutdown-key";
    if (req.headers["x-shutdown-secret"] !== shutdownSecret) {
      return res.status(403).json({ error: "Invalid shutdown secret" });
    }
    res.json({ message: "Server shutting down..." });
    process.exit(0);
  });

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

  // User settings routes
  app.get("/api/settings", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const user = await storage.getUser(req.user.id);
      if (!user) return res.status(404).json({ error: "User not found" });
      
      // SECURITY: Never send access tokens to client
      res.json({
        userPixelId: user.userPixelId,
        gtmContainerId: user.gtmContainerId
        // Note: userAccessToken is intentionally excluded for security
      });
    } catch (error) {
      console.error('Get settings error:', error);
      res.status(500).json({ error: String(error) });
    }
  });

  app.patch("/api/settings/password", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const { currentPassword, newPassword } = req.body;
      if (!currentPassword || !newPassword) {
        return res.status(400).json({ error: "Current and new password are required" });
      }

      const user = await storage.getUser(req.user.id);
      if (!user) return res.status(404).json({ error: "User not found" });

      // Verify current password
      const isValid = await storage.verifyPassword(user.username, currentPassword);
      if (!isValid) {
        return res.status(401).json({ error: "Current password is incorrect" });
      }

      // Hash and update new password
      const hashedPassword = await hashPassword(newPassword);
      await storage.updateUserPassword(req.user.id, hashedPassword);

      res.json({ message: "Password updated successfully" });
    } catch (error) {
      console.error('Update password error:', error);
      res.status(500).json({ error: String(error) });
    }
  });

  app.patch("/api/settings/tracking", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const settingsData = updateUserSettingsSchema.parse(req.body);
      const user = await storage.updateUserSettings(req.user.id, settingsData);
      
      // SECURITY: Never send access tokens to client
      res.json({
        userPixelId: user.userPixelId,
        gtmContainerId: user.gtmContainerId
        // Note: userAccessToken is intentionally excluded
      });
    } catch (error) {
      console.error('Update tracking settings error:', error);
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
      console.log('\n=== Channel Creation Request Debug ===');
      console.log('Raw form data received:', req.body);
      console.log('Template before validation:', req.body.template);
      console.log('Template schema validation:', req.body.template);

      // Validate user exists
      const user = await storage.getUser(req.user.id);
      if (!user) {
        console.log('❌ User not found in database:', req.user.id);
        return res.status(401).json({ error: "User not found" });
      }

      // Check if template is WhatsApp
      const isWhatsAppTemplate = req.body.template === 'whatsapp';
      
      // Prepare base channel data
      const baseChannelData = {
        name: req.body.name,
        nickname: req.body.nickname || undefined,
        subscribers: parseInt(req.body.subscribers),
        invite_link: req.body.invite_link, // Use snake_case as defined in schema
        description: req.body.description || undefined,
        custom_pixel_id: req.body.custom_pixel_id || undefined,
        custom_access_token: req.body.custom_access_token || undefined,
        template: req.body.template
      };
      
      // Parse and validate channel data
      const channelData = isWhatsAppTemplate
        ? insertChannelSchema.parse({
            ...baseChannelData,
            whatsapp_number: req.body.whatsapp_number || null,
            whatsapp_message: req.body.whatsapp_message || null
          })
        : insertChannelSchema.parse(baseChannelData);

      console.log('✅ Channel data validated:', channelData);

      const channel = await storage.createChannel(channelData, user.id, req.file);
      console.log('✅ Channel created:', channel);

      res.status(201).json(channel);
    } catch (error) {
      console.error('❌ Channel creation error:', error);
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
      // Check if template is WhatsApp
      const isWhatsAppTemplate = req.body.template === 'whatsapp';
      
      // For non-WhatsApp templates, remove WhatsApp-specific fields
      let updateData = { ...req.body };
      
      if (isWhatsAppTemplate) {
        // For WhatsApp template, ensure WhatsApp fields are included
        updateData.whatsapp_number = req.body.whatsapp_number || null;
        updateData.whatsapp_message = req.body.whatsapp_message || null;
      } else {
        // For non-WhatsApp templates, remove WhatsApp fields
        delete updateData.whatsapp_number;
        delete updateData.whatsapp_message;
      }
      
      const updatedChannel = await storage.updateChannel(channelId, updateData, req.file);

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

  // Agency settings routes
  app.get("/api/agency-settings", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const user = await storage.getUser(req.user.id);
      if (!user) return res.sendStatus(404);
      
      // Check if the fields exist in the database
      const hasAgencyFields = typeof user.agencyName !== 'undefined' || typeof user.agencyUrl !== 'undefined';
      
      // Set proper cache control headers to prevent caching
      res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.set('Pragma', 'no-cache');
      res.set('Expires', '0');
      
      // Use a dynamic ETag based on current time to ensure revalidation
      const etag = `"agency-${user.id}-${Date.now()}"`;
      res.set('ETag', etag);
      
      res.json({
        agencyName: hasAgencyFields ? user.agencyName || 'MarketIQ' : 'MarketIQ',
        agencyUrl: user.agencyUrl || '/',
        agencyFooterPrefix: user.agencyFooterPrefix || 'Managed By'
      });
    } catch (error) {
      console.error('Error fetching agency settings:', error);
      res.status(500).json({ error: String(error) });
    }
  });
  
  // Public endpoint to get agency info for a channel
  app.get("/api/channels/:uuid/agency-info", async (req, res) => {
    try {
      const channel = await storage.getChannel(req.params.uuid);
      if (!channel) {
        return res.status(404).json({ error: 'Channel not found' });
      }
      
      const user = await storage.getUser(channel.user_id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      // Generate cache key 
      const cacheKey = `agency_${channel.user_id}`;
      
      // Always set proper cache control headers
      // Use no-cache to require revalidation but allow caching
      res.set('Cache-Control', 'no-cache, must-revalidate');
      res.set('Pragma', 'no-cache');
      
      // Use timestamp-based ETag to ensure proper cache validation
      const etag = `"${cacheKey}-${Date.now()}"`;
      res.set('ETag', etag);
      
      // Check if this info is cached - but don't use 304 responses
      // Always return fresh content
      const cachedInfo = cache.get(cacheKey);
      
      // Check if the fields exist in the database
      const hasAgencyFields = typeof user.agencyName !== 'undefined' || typeof user.agencyUrl !== 'undefined';
      
      const agencyInfo = {
        agencyName: hasAgencyFields ? user.agencyName || 'MarketIQ' : 'MarketIQ',
        agencyUrl: user.agencyUrl || '/',
        agencyFooterPrefix: user.agencyFooterPrefix || 'Managed By'
      };
      
      // Cache for 5 minutes in server memory, but use no-cache for HTTP
      cache.set(cacheKey, agencyInfo);
      
      // Send the response - headers already set above
      res.json(agencyInfo);
    } catch (error) {
      console.error('Error fetching channel agency info:', error);
      res.status(500).json({ error: String(error) });
    }
  });

  app.post("/api/agency-settings", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const { agencyName, agencyUrl, agencyFooterPrefix } = req.body;
      
      if (!agencyName || !agencyUrl) {
        return res.status(400).json({ error: "Agency name and URL are required" });
      }
      
      const user = await storage.updateAgencyInfo(
        req.user.id, 
        agencyName, 
        agencyUrl,
        agencyFooterPrefix
      );
      
      // Clear the cache key for this user's agency info
      const cacheKey = `agency_${req.user.id}`;
      cache.del(cacheKey);
      
      // Set proper cache control headers
      res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.set('Pragma', 'no-cache');
      res.set('Expires', '0');
      
      res.json({
        agencyName: user.agencyName,
        agencyUrl: user.agencyUrl,
        agencyFooterPrefix: user.agencyFooterPrefix
      });
    } catch (error) {
      console.error('Error updating agency settings:', error);
      res.status(500).json({ error: String(error) });
    }
  });


  // Create http server and return it
  const httpServer = createServer(app);
  return httpServer;
}