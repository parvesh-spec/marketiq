import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth, hashPassword } from "./auth";
import { storage } from "./storage";
import { insertChannelSchema, updateChannelSchema, insertPixelSettingsSchema, updateUserSettingsSchema, insertContactSubmissionSchema } from "@shared/schema";
import { isValidTemplate } from "@shared/templates";
import multer from "multer";
import { z } from "zod";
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
      const passwordSchema = z.object({
        currentPassword: z.string().min(1, "Current password is required"),
        newPassword: z.string().min(8, "New password must be at least 8 characters")
      });

      const validatedData = passwordSchema.parse(req.body);
      const { currentPassword, newPassword } = validatedData;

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
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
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

  // Contact form submission (public route)
  app.post("/api/contact", async (req, res) => {
    try {
      const submissionData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(submissionData);
      res.status(201).json({ message: "Message sent successfully", id: submission.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      console.error('Contact submission error:', error);
      res.status(500).json({ error: "Failed to submit message" });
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

  // Template category and template routes
  app.get("/api/template-categories", async (req, res) => {
    try {
      const categories = await storage.getTemplateCategories();
      res.json(categories);
    } catch (error) {
      console.error('Get template categories error:', error);
      res.status(500).json({ error: String(error) });
    }
  });

  app.get("/api/templates", async (req, res) => {
    try {
      const categoryId = req.query.categoryId ? parseInt(req.query.categoryId as string) : undefined;
      const templates = await storage.getTemplates(categoryId);
      res.json(templates);
    } catch (error) {
      console.error('Get templates error:', error);
      res.status(500).json({ error: String(error) });
    }
  });

  app.get("/api/destinations", async (req, res) => {
    try {
      const destinations = await storage.getDestinations();
      res.json(destinations);
    } catch (error) {
      console.error('Get destinations error:', error);
      res.status(500).json({ error: String(error) });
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

  // Helper function to fire Facebook Conversion API for a single pixel
  async function fireConversionEvent(pixelId: string, accessToken: string, eventData: any, level: string) {
    if (!pixelId || !accessToken) {
      console.log(`⚠️ Skipping ${level} - Missing pixel ID or access token`);
      return null;
    }

    try {
      console.log(`📤 Firing ${level} Conversion API:`, pixelId);
      const response = await fetch(`https://graph.facebook.com/v18.0/${pixelId}/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(eventData)
      });

      const result = await response.json();
      if (!response.ok) {
        console.error(`❌ ${level} API Error:`, result);
        return { success: false, error: result };
      }

      console.log(`✅ ${level} event tracked successfully`);
      return { success: true, result };
    } catch (error) {
      console.error(`❌ ${level} tracking failed:`, error);
      return { success: false, error: String(error) };
    }
  }

  // Track subscribe events with 3-level tracking (Environment + User + Channel)
  app.post("/api/channels/:uuid/track-subscribe", async (req, res) => {
    try {
      console.log('\n=== Server-Side 3-Level Event Tracking ===');
      console.log('Tracking channel contact event for:', req.params.uuid);

      const channel = await storage.getChannel(req.params.uuid);
      if (!channel) {
        console.error('❌ Channel not found:', req.params.uuid);
        return res.status(404).json({ error: 'Channel not found' });
      }

      const user = await storage.getUser(channel.user_id);
      if (!user) {
        console.error('❌ User not found:', channel.user_id);
        return res.status(404).json({ error: 'User not found' });
      }

      console.log('✅ Found channel and user:', {
        channel: channel.name,
        user_id: channel.user_id,
        uuid: channel.uuid
      });

      // Prepare common event data
      const cookies = req.cookies || {};
      const userAgent = req.headers['user-agent'] || '';
      const clientIp = req.ip || req.connection.remoteAddress || '';
      const referer = req.headers.referer || '';
      const { eventId } = req.body;

      const userData: any = {
        client_ip_address: clientIp,
        client_user_agent: userAgent,
      };

      if (cookies._fbp) userData.fbp = cookies._fbp;
      if (cookies._fbc) userData.fbc = cookies._fbc;

      const baseEventData = {
        data: [{
          event_name: 'Contact',
          event_time: Math.floor(Date.now() / 1000),
          action_source: 'website',
          event_source_url: referer,
          event_id: eventId,
          user_data: userData,
          custom_data: {
            content_name: channel.name,
            content_type: 'channel',
            content_ids: [channel.uuid]
          }
        }]
      };

      const results: any[] = [];

      // LEVEL 1: Environment/Company pixel
      const environmentPixelId = '520700944644';
      const environmentAccessToken = process.env.FACEBOOK_ACCESS_TOKEN;
      if (environmentPixelId && environmentAccessToken) {
        const result = await fireConversionEvent(
          environmentPixelId,
          environmentAccessToken,
          baseEventData,
          'Level 1 (Environment)'
        );
        if (result) results.push({ level: 'environment', ...result });
      }

      // LEVEL 2: User-level pixel
      if (user.userPixelId && user.userAccessToken) {
        const result = await fireConversionEvent(
          user.userPixelId,
          user.userAccessToken,
          baseEventData,
          'Level 2 (User)'
        );
        if (result) results.push({ level: 'user', ...result });
      }

      // LEVEL 3: Channel-level pixel (override)
      if (channel.custom_pixel_id && channel.custom_access_token) {
        const result = await fireConversionEvent(
          channel.custom_pixel_id,
          channel.custom_access_token,
          baseEventData,
          'Level 3 (Channel)'
        );
        if (result) results.push({ level: 'channel', ...result });
      }

      console.log('=== 3-Level Server-Side Tracking Complete ===\n');
      console.log('Results:', results);

      res.json({
        success: true,
        levels_fired: results.length,
        results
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
      // Fetch current channel to ensure we have the existing template value
      const currentChannels = await storage.getUserChannels(req.user.id);
      const currentChannel = currentChannels.find(c => c.id === channelId);
      
      if (!currentChannel) {
        return res.status(404).json({ error: "Channel not found" });
      }

      // Validate request body using update schema
      const validationResult = updateChannelSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Validation failed", 
          details: validationResult.error.issues 
        });
      }

      const validatedData = validationResult.data;

      // Ensure template is always set - use validated value or fall back to current channel template
      // If current channel has invalid template, default to 'default'
      const templateToUse = validatedData.template || 
        (isValidTemplate(currentChannel.template) ? currentChannel.template : 'default');

      // Check if template is WhatsApp
      const isWhatsAppTemplate = templateToUse === 'whatsapp';
      
      // For non-WhatsApp templates, remove WhatsApp-specific fields
      let updateData = { ...validatedData, template: templateToUse };
      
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
        console.log(`✅ Cache cleared for channel UUID: ${channel.uuid}`);
      }

      // Force browser to not use cached version
      res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.set('Pragma', 'no-cache');
      res.set('Expires', '0');
      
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

  // User tracking settings endpoint for landing pages (3-level tracking)
  app.get("/api/channels/:uuid/tracking-settings", async (req, res) => {
    try {
      const channel = await storage.getChannel(req.params.uuid);
      if (!channel) {
        return res.status(404).json({ error: "Channel not found" });
      }

      const user = await storage.getUser(channel.user_id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      // SECURITY: Never expose access tokens to client side
      res.json({
        // Environment/Company level (hardcoded)
        environmentPixelId: '520700944644',
        environmentGtmId: process.env.GTM_CONTAINER_ID || '',
        
        // User level (from user settings)
        userPixelId: user.userPixelId,
        userGtmId: user.gtmContainerId,
        
        // Channel level (from channel settings - overrides)
        channelPixelId: channel.custom_pixel_id,
        channelGtmId: channel.custom_gtm_id
      });
    } catch (error) {
      console.error('Error fetching tracking settings:', error);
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