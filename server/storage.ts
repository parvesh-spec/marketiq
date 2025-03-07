import { users, channels, pixelSettings, type User, type InsertUser, type Channel, type InsertChannel, type InsertPixelSettings } from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";
import { randomUUID } from "node:crypto";
import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary
cloudinary.config(process.env.CLOUDINARY_URL!);

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByApiKey(apiKey: string): Promise<User | undefined>;  // Added method
  createUser(user: InsertUser): Promise<User>;
  getUsers(): Promise<User[]>;
  updateUserRole(userId: number, role: string): Promise<User>;

  getPixelSettings(userId: number): Promise<any>;
  createPixelSettings(settings: InsertPixelSettings, userId: number): Promise<any>;
  updatePixelSettings(userId: number, settings: InsertPixelSettings): Promise<any>;

  createChannel(channel: InsertChannel, userId: number, logoFile: Express.Multer.File): Promise<Channel>;
  updateChannel(channelId: number, channel: Partial<InsertChannel>, logoFile?: Express.Multer.File): Promise<Channel>;
  getChannel(uuid: string): Promise<Channel | undefined>;
  getUserChannels(userId: number): Promise<Channel[]>;
  deleteChannel(channelId: number): Promise<void>;

  sessionStore: session.Store;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new PostgresSessionStore({ 
      pool, 
      createTableIfMissing: true 
    });
  }

  // Helper function to upload image to Cloudinary
  private async uploadImage(file: Express.Multer.File, uuid: string): Promise<string> {
    try {
      console.log('Starting image upload to Cloudinary...');

      // Convert buffer to base64 for Cloudinary upload
      const base64Image = file.buffer.toString('base64');

      // Upload to Cloudinary with specific options
      const result = await cloudinary.uploader.upload(`data:${file.mimetype};base64,${base64Image}`, {
        public_id: `channel_logos/${uuid}`, // Organize in channel_logos folder
        overwrite: true, // Overwrite if exists
        resource_type: 'image',
        transformation: [
          { width: 500, crop: 'limit' }, // Limit max width to 500px
          { quality: 'auto:good' } // Automatic quality optimization
        ]
      });

      console.log('Image uploaded successfully to Cloudinary:', {
        public_id: result.public_id,
        url: result.secure_url,
        format: result.format,
        size: result.bytes
      });

      return result.secure_url;
    } catch (error) {
      console.error('Error uploading to Cloudinary:', error);
      if (error instanceof Error) {
        console.error('Error details:', error.message);
        console.error('Stack trace:', error.stack);
      }
      throw new Error('Failed to upload image to Cloudinary');
    }
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUsers(): Promise<User[]> {
    return await db.select().from(users).where(eq(users.isActive, true));
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUserRole(userId: number, role: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ role })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async getPixelSettings(userId: number): Promise<PixelSettings | undefined> {
    const [settings] = await db
      .select()
      .from(pixelSettings)
      .where(eq(pixelSettings.userId, userId));
    return settings;
  }

  async createPixelSettings(insertSettings: InsertPixelSettings, userId: number): Promise<PixelSettings> {
    const [settings] = await db
      .insert(pixelSettings)
      .values({ ...insertSettings, userId })
      .returning();
    return settings;
  }

  async updatePixelSettings(userId: number, insertSettings: InsertPixelSettings): Promise<PixelSettings> {
    const [settings] = await db
      .update(pixelSettings)
      .set(insertSettings)
      .where(eq(pixelSettings.userId, userId))
      .returning();
    return settings;
  }

  async createChannel(insertChannel: InsertChannel, userId: number, logoFile: Express.Multer.File): Promise<Channel> {
    try {
      console.log('Creating new channel with logo...');
      const uuid = randomUUID();

      // Upload logo to Cloudinary
      const logoUrl = await this.uploadImage(logoFile, uuid);
      console.log('Logo uploaded, URL:', logoUrl);

      // Create channel data with proper structure
      const channelData = {
        name: String(insertChannel.name || '').trim(),
        subscribers: Number(insertChannel.subscribers),
        logo: logoUrl,
        invite_link: String(insertChannel.invite_link || '').trim(),
        description: insertChannel.description ? String(insertChannel.description).trim() : null,
        user_id: userId,
        uuid: uuid,
        custom_pixel_id: insertChannel.custom_pixel_id ? String(insertChannel.custom_pixel_id).trim() : null,
        custom_access_token: insertChannel.custom_access_token ? String(insertChannel.custom_access_token).trim() : null,
        deleted: false,
        nickname: insertChannel.nickname ? String(insertChannel.nickname).trim() : null,
        template: insertChannel.template
      };

      try {
        const [channel] = await db
          .insert(channels)
          .values(channelData)
          .returning();

        console.log('Channel created successfully:', {
          id: channel.id,
          name: channel.name,
          logo: channel.logo
        });

        return channel;
      } catch (dbError: any) {
        console.error('Database Error:', {
          message: dbError.message,
          code: dbError.code,
          details: dbError.details,
        });
        throw new Error(`Database error: ${dbError.message}`);
      }
    } catch (error) {
      console.error('Channel creation failed:', error);
      throw error;
    }
  }

  async updateChannel(channelId: number, channel: Partial<InsertChannel>, logoFile?: Express.Multer.File): Promise<Channel> {
    const updateData: any = { ...channel };

    if (logoFile) {
      console.log('Updating channel with new logo...');

      // Get the existing channel to get its UUID
      const [existingChannel] = await db
        .select()
        .from(channels)
        .where(eq(channels.id, channelId));

      if (!existingChannel) {
        throw new Error('Channel not found');
      }

      // Upload new logo to Cloudinary using existing UUID
      const logoUrl = await this.uploadImage(logoFile, existingChannel.uuid);
      updateData.logo = logoUrl;
      console.log('New logo uploaded, URL:', logoUrl);
    }

    const [updatedChannel] = await db
      .update(channels)
      .set(updateData)
      .where(eq(channels.id, channelId))
      .returning();

    return updatedChannel;
  }

  async getChannel(uuid: string): Promise<Channel | undefined> {
    console.log('=== Get Channel Debug ===');
    console.log('Fetching channel with UUID:', uuid);

    const [channel] = await db
      .select()
      .from(channels)
      .where(
        and(
          eq(channels.uuid, uuid),
          eq(channels.deleted, false)
        )
      );

    console.log('Fetched channel data:', {
      id: channel?.id,
      name: channel?.name,
      template: channel?.template,
    });

    return channel;
  }

  async getUserChannels(userId: number): Promise<Channel[]> {
    console.log('\n=== Get User Channels Debug ===');
    console.log('Fetching channels for user:', userId);

    const userChannels = await db
      .select()
      .from(channels)
      .where(
        and(
          eq(channels.user_id, userId),
          eq(channels.deleted, false)
        )
      );

    console.log('Found channels count:', userChannels.length);
    if (userChannels.length > 0) {
      console.log('Sample channel:', {
        id: userChannels[0].id,
        name: userChannels[0].name,
        user_id: userChannels[0].user_id
      });
    }

    return userChannels;
  }

  async deleteChannel(channelId: number): Promise<void> {
    console.log('Starting deleteChannel process for ID:', channelId);

    try {
      // Get the channel to get its public_id for Cloudinary deletion
      const [channel] = await db
        .select()
        .from(channels)
        .where(eq(channels.id, channelId));

      if (channel) {
        try {
          // Extract public_id from the Cloudinary URL
          const urlParts = channel.logo.split('/');
          const filename = urlParts[urlParts.length - 1].split('.')[0];
          const publicId = `channel_logos/${filename}`;

          // Delete image from Cloudinary
          const result = await cloudinary.uploader.destroy(publicId);
          console.log('Deleted image from Cloudinary:', { publicId, result });
        } catch (error) {
          console.error('Error deleting image from Cloudinary:', error);
          // Continue with channel deletion even if image deletion fails
        }
      }

      // Soft delete the channel by setting deleted=true
      const [updatedChannel] = await db
        .update(channels)
        .set({ deleted: true })
        .where(eq(channels.id, channelId))
        .returning();

      if (!updatedChannel) {
        throw new Error(`Failed to update channel ${channelId}`);
      }

      console.log('Channel soft deleted successfully:', {
        id: updatedChannel.id,
        deleted: updatedChannel.deleted
      });

    } catch (error) {
      console.error('Error in deleteChannel:', error);
      throw error; 
    }
  }

  async getUserByApiKey(apiKey: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.apiKey, apiKey));
    return user;
  }
}

export const storage = new DatabaseStorage();