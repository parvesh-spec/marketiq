import { Router } from "express";
import { storage } from "../storage";
import { insertChannelSchema } from "@shared/schema";
import type { Request, Response, NextFunction } from "express";

// Version tracking for debugging
console.log('\n=== External Routes Loaded (v2) ===\n');

const router = Router();

interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    username: string;
    role: string;
  };
}

// Middleware to validate API key
const validateApiKey = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const apiKey = req.headers['x-api-key'];
  if (!apiKey || typeof apiKey !== 'string') {
    return res.status(401).json({ error: 'API key is required' });
  }

  try {
    const user = await storage.getUserByApiKey(apiKey);
    if (!user) {
      return res.status(401).json({ error: 'Invalid API key' });
    }
    req.user = user;
    next();
  } catch (error) {
    console.error('API key validation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Create channel endpoint
router.post("/channels", validateApiKey, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      console.log('❌ User not authenticated');
      return res.status(401).json({ error: 'Authentication required' });
    }

    // Enhanced auth debugging
    console.log('\n=== Channel Creation Request Debug ===');
    console.log('Raw form data received:', req.body);
    console.log('Description received:', req.body.description);
    console.log('Template before validation:', req.body.template);

    // Validate user exists
    const user = await storage.getUser(req.user.id);
    if (!user) {
      console.log('❌ User not found in database:', req.user.id);
      return res.status(401).json({ error: "User not found" });
    }

    // Parse and validate channel data
    const channelData = insertChannelSchema.parse({
      name: req.body.name,
      nickname: req.body.nickname || undefined,
      subscribers: parseInt(req.body.subscribers),
      invite_link: req.body.invite_link,
      description: req.body.description ? String(req.body.description).trim() : undefined, // Ensure description is properly handled
      custom_pixel_id: req.body.custom_pixel_id || undefined,
      custom_access_token: req.body.custom_access_token || undefined,
      template: req.body.template || 'default'
    });

    console.log('✅ Channel data validated:', channelData);
    console.log('Description after validation:', channelData.description);

    // Validate and fetch logo URL
    const logoUrl = req.body.logo;
    if (!logoUrl) {
      console.log('❌ Logo URL missing');
      return res.status(400).json({ error: "Logo URL is required" });
    }

    try {
      console.log('📥 Fetching logo from URL:', logoUrl);

      // Fetch the image from URL
      const response = await fetch(logoUrl);
      if (!response.ok) {
        console.error('❌ Failed to fetch logo:', response.statusText);
        return res.status(400).json({ error: "Failed to fetch logo from URL" });
      }

      const buffer = await response.arrayBuffer();
      const contentType = response.headers.get('content-type') || 'image/png';

      console.log('✅ Logo fetched successfully:', {
        contentType,
        size: buffer.byteLength
      });

      // Create a mock file object that storage.createChannel expects
      const mockFile = {
        buffer: Buffer.from(buffer),
        originalname: 'logo.png',
        fieldname: 'logo',
        encoding: '7bit',
        mimetype: contentType,
        size: buffer.byteLength
      } as Express.Multer.File;

      // Create channel using storage
      const channel = await storage.createChannel(channelData, req.user.id, mockFile);

      // Generate channel URL with /channels/
      console.log('Generating channel URL for UUID:', channel.uuid);
      const channelUrl = `${req.protocol}://${req.get('host')}/channels/${channel.uuid}`;
      console.log('Generated channel URL:', channelUrl);

      console.log('📤 Sending API response with URL:', {
        uuid: channel.uuid,
        url: channelUrl,
        description: channel.description // Log description in response
      });

      // Return success response with channel URL
      res.status(201).json({
        success: true,
        channel: {
          uuid: channel.uuid,
          name: channel.name,
          description: channel.description, // Include description in response
          channel_url: channelUrl
        }
      });
    } catch (error) {
      console.error('❌ Error processing logo URL:', error);
      res.status(400).json({ 
        error: "Failed to process logo URL",
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }

  } catch (error) {
    console.error('❌ Channel creation error:', error);
    res.status(400).json({ error: String(error) });
  }
});

export default router;