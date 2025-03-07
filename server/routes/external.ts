import { Router } from "express";
import { storage } from "../storage";
import { insertChannelSchema } from "@shared/schema";
import type { Request, Response, NextFunction } from "express";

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
      return res.status(401).json({ error: 'Authentication required' });
    }

    // Parse and validate channel data
    const channelData = insertChannelSchema.parse({
      name: req.body.name,
      nickname: req.body.nickname || undefined,
      subscribers: parseInt(req.body.subscribers),
      invite_link: req.body.invite_link,
      description: req.body.description || undefined,
      template: req.body.template || "default",
      custom_pixel_id: req.body.custom_pixel_id || undefined,
      custom_access_token: req.body.custom_access_token || undefined
    });

    // Create a mock file object from the logo URL
    const logoUrl = req.body.logo;
    if (!logoUrl) {
      return res.status(400).json({ error: "Logo URL is required" });
    }

    // Create a mock file object that storage.createChannel expects
    const mockFile = {
      buffer: Buffer.from(logoUrl),
      originalname: 'logo.png',
      fieldname: 'logo',
      encoding: '7bit',
      mimetype: 'image/png',
      size: logoUrl.length
    } as Express.Multer.File;

    // Create channel using storage
    const channel = await storage.createChannel(channelData, req.user.id, mockFile);

    // Generate landing page URL
    const landingPageUrl = `${req.protocol}://${req.get('host')}/landing/${channel.uuid}`;

    // Return success response with landing page URL
    res.status(201).json({
      success: true,
      channel: {
        uuid: channel.uuid,
        name: channel.name,
        landing_page_url: landingPageUrl
      }
    });

  } catch (error) {
    console.error('Channel creation error:', error);
    res.status(400).json({ error: String(error) });
  }
});

export default router;