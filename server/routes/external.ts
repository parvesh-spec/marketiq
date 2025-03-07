import { Router } from "express";
import multer from "multer";
import { storage } from "../storage";
import { insertChannelSchema } from "@shared/schema";
import { join } from "path";
import type { Request, Response, NextFunction } from "express";

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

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
router.post("/channels", validateApiKey, upload.single('logo'), async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    if (!req.file) {
      return res.status(400).json({ error: "Logo file is required" });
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

    // Create channel using storage
    const channel = await storage.createChannel(channelData, req.user.id, req.file);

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