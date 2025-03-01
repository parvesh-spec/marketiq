import { users, channels, pixelSettings, type User, type InsertUser, type Channel, type InsertChannel, type PixelSettings, type InsertPixelSettings } from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";
import { randomUUID } from "node:crypto";
import { writeFile, mkdir, unlink } from "fs/promises";
import { join } from "path";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getUsers(): Promise<User[]>;
  updateUserRole(userId: number, role: string): Promise<User>;

  getPixelSettings(userId: number): Promise<PixelSettings | undefined>;
  createPixelSettings(settings: InsertPixelSettings, userId: number): Promise<PixelSettings>;
  updatePixelSettings(userId: number, settings: InsertPixelSettings): Promise<PixelSettings>;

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
    // Configure session store with proper settings for production
    this.sessionStore = new PostgresSessionStore({ 
      pool, 
      createTableIfMissing: true,
      tableName: 'session',
      // Add error handling and connection management
      errorLog: console.error.bind(console),
      pruneSessionInterval: 60 * 15 // Prune expired sessions every 15 minutes
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    try {
      const [user] = await db.select().from(users).where(eq(users.id, id));
      return user;
    } catch (error) {
      console.error('Error fetching user by ID:', error);
      throw error;
    }
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    try {
      const [user] = await db.select().from(users).where(eq(users.username, username));
      return user;
    } catch (error) {
      console.error('Error fetching user by username:', error);
      throw error;
    }
  }

  async getUsers(): Promise<User[]> {
    try {
      return await db.select().from(users).where(eq(users.isActive, true));
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    try {
      const [user] = await db.insert(users).values(insertUser).returning();
      return user;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  async updateUserRole(userId: number, role: string): Promise<User> {
    try {
      const [user] = await db
        .update(users)
        .set({ role })
        .where(eq(users.id, userId))
        .returning();
      return user;
    } catch (error) {
      console.error('Error updating user role:', error);
      throw error;
    }
  }

  async getPixelSettings(userId: number): Promise<PixelSettings | undefined> {
    try {
      const [settings] = await db
        .select()
        .from(pixelSettings)
        .where(eq(pixelSettings.userId, userId));
      return settings;
    } catch (error) {
      console.error('Error fetching pixel settings:', error);
      throw error;
    }
  }

  async createPixelSettings(insertSettings: InsertPixelSettings, userId: number): Promise<PixelSettings> {
    try {
      const [settings] = await db
        .insert(pixelSettings)
        .values({ ...insertSettings, userId })
        .returning();
      return settings;
    } catch (error) {
      console.error('Error creating pixel settings:', error);
      throw error;
    }
  }

  async updatePixelSettings(userId: number, insertSettings: InsertPixelSettings): Promise<PixelSettings> {
    try {
      const [settings] = await db
        .update(pixelSettings)
        .set(insertSettings)
        .where(eq(pixelSettings.userId, userId))
        .returning();
      return settings;
    } catch (error) {
      console.error('Error updating pixel settings:', error);
      throw error;
    }
  }

  async createChannel(insertChannel: InsertChannel, userId: number, logoFile: Express.Multer.File): Promise<Channel> {
    try {
      const uuid = randomUUID();
      const filename = `${uuid}-${logoFile.originalname}`;
      const uploadDir = join(process.cwd(), 'uploads', 'logos');
      await mkdir(uploadDir, { recursive: true });

      const logoPath = join(uploadDir, filename);
      await writeFile(logoPath, logoFile.buffer);

      const logoUrl = `/uploads/logos/${filename}`;

      // Debug log
      console.log('\n=== Channel Creation Debug ===');
      console.log('Input data:', {
        insertChannel,
        userId,
        logoUrl
      });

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

      console.log('Channel data for insert:', channelData);

      try {
        const [channel] = await db
          .insert(channels)
          .values(channelData)
          .returning();

        console.log('Channel created successfully:', channel);
        return channel;
      } catch (dbError: any) {
        console.error('Database Error:', {
          message: dbError.message,
          code: dbError.code,
          details: dbError.details,
          query: db.insert(channels).values(channelData).toSQL()
        });
        throw new Error(`Database error: ${dbError.message}`);
      }
    } catch (error) {
      console.error('Channel creation failed:', error);
      throw error;
    }
  }

  async updateChannel(channelId: number, channel: Partial<InsertChannel>, logoFile?: Express.Multer.File): Promise<Channel> {
    let logoUrl;

    if (logoFile) {
      const uuid = randomUUID();
      const filename = `${uuid}-${logoFile.originalname}`;
      const uploadDir = join(process.cwd(), 'uploads', 'logos');
      await mkdir(uploadDir, { recursive: true });

      const logoPath = join(uploadDir, filename);
      await writeFile(logoPath, logoFile.buffer);

      logoUrl = `/uploads/logos/${filename}`;
    }

    try {
      const [updatedChannel] = await db
        .update(channels)
        .set({ 
          ...channel,
          ...(logoUrl && { logo: logoUrl }),
        })
        .where(eq(channels.id, channelId))
        .returning();

      return updatedChannel;
    } catch (error) {
      console.error('Error updating channel:', error);
      throw error;
    }
  }

  async getChannel(uuid: string): Promise<Channel | undefined> {
    console.log('=== Get Channel Debug ===');
    console.log('Fetching channel with UUID:', uuid);

    try {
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
    } catch (error) {
      console.error('Error fetching channel:', error);
      throw error;
    }
  }

  async getUserChannels(userId: number): Promise<Channel[]> {
    console.log('\n=== Get User Channels Debug ===');
    console.log('Fetching channels for user:', userId);

    try {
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
    } catch (error) {
      console.error('Error fetching user channels:', error);
      throw error;
    }
  }

  async deleteChannel(channelId: number): Promise<void> {
    console.log('Starting deleteChannel process for ID:', channelId);

    try {
      // First, get the channel details to delete the logo file
      const [channel] = await db
        .select()
        .from(channels)
        .where(eq(channels.id, channelId));

      console.log('Found channel to delete:', channel);

      if (channel?.logo) {
        try {
          // Delete the logo file from the filesystem
          const logoPath = join(process.cwd(), channel.logo.replace(/^\/uploads/, 'uploads'));
          await unlink(logoPath);
          console.log('Logo file deleted successfully:', logoPath);
        } catch (error) {
          console.error('Error deleting logo file:', error);
          // Continue with channel deletion even if logo deletion fails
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

      console.log('Channel updated successfully:', {
        id: updatedChannel.id,
        deleted: updatedChannel.deleted
      });

    } catch (error) {
      console.error('Error in deleteChannel:', error);
      throw error; 
    }
  }
}

export const storage = new DatabaseStorage();