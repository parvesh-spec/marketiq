import { users, channels, pixelSettings, contactSubmissions, templateCategories, templates, destinations, type User, type InsertUser, type Channel, type InsertChannel, type InsertPixelSettings, type InsertContactSubmission, type ContactSubmission, type TemplateCategory, type Template, type Destination } from "@shared/schema";
import type { PixelSettings } from "../types"; // Define this if not already defined
import { db } from "./db";
import { eq, and } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";
import { randomUUID } from "node:crypto";
import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || '',
  api_key: process.env.CLOUDINARY_API_KEY || '',
  api_secret: process.env.CLOUDINARY_API_SECRET || ''
});

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByIdentifier(identifier: string): Promise<User | undefined>;
  getUserByApiKey(apiKey: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getUsers(): Promise<User[]>;
  updateUserRole(userId: number, role: string): Promise<User>;
  updateUserPassword(userId: number, hashedPassword: string): Promise<User>;
  setLegacyPasswordFlag(userId: number, isLegacy: boolean): Promise<void>;
  updateAgencyInfo(userId: number, agencyName: string, agencyUrl: string, agencyFooterPrefix?: string): Promise<User>;

  getPixelSettings(userId: number): Promise<any>;
  createPixelSettings(settings: InsertPixelSettings, userId: number): Promise<any>;
  updatePixelSettings(userId: number, settings: InsertPixelSettings): Promise<any>;

  createChannel(channel: InsertChannel, userId: number, logoFile: Express.Multer.File): Promise<Channel>;
  updateChannel(channelId: number, channel: Partial<InsertChannel>, logoFile?: Express.Multer.File): Promise<Channel>;
  getChannel(uuid: string): Promise<Channel | undefined>;
  getUserChannels(userId: number): Promise<Channel[]>;
  deleteChannel(channelId: number): Promise<void>;

  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;

  getTemplateCategories(): Promise<TemplateCategory[]>;
  getTemplates(categoryId?: number): Promise<Template[]>;
  getDestinations(): Promise<Destination[]>;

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

  // Helper function to merge JSONB data into Channel object
  private mergeChannelData(channel: Channel): Channel {
    if (!channel.template_data) {
      return channel;
    }

    const templateData = channel.template_data as any;

    // Merge profile data (with fallback to existing columns)
    if (templateData.profile) {
      return {
        ...channel,
        name: templateData.profile.name || channel.name,
        nickname: templateData.profile.nickname || channel.nickname,
        logo: templateData.profile.logo || channel.logo,
        invite_link: templateData.profile.inviteLink || channel.invite_link,
        description: templateData.profile.description || channel.description,
        subscribers: templateData.profile.subscribers || channel.subscribers,
        // Merge tracking data
        custom_pixel_id: templateData.tracking?.customPixelId || channel.custom_pixel_id,
        custom_access_token: templateData.tracking?.customAccessToken || channel.custom_access_token,
        custom_gtm_id: templateData.tracking?.customGtmId || channel.custom_gtm_id,
        // Merge whatsapp data
        whatsapp_number: templateData.whatsapp?.number || channel.whatsapp_number,
        whatsapp_message: templateData.whatsapp?.message || channel.whatsapp_message,
      };
    }

    return channel;
  }

  // Helper function to upload image to Cloudinary
  private async uploadImage(file: Express.Multer.File, uuid: string): Promise<string> {
    try {
      console.log('Starting image upload to Cloudinary...', {
        fileSize: file.buffer.length,
        mimeType: file.mimetype,
        uuid: uuid,
        cloudinaryConfig: {
          cloudName: process.env.CLOUDINARY_CLOUD_NAME,
          hasApiKey: !!process.env.CLOUDINARY_API_KEY,
          hasApiSecret: !!process.env.CLOUDINARY_API_SECRET
        }
      });

      if (!file.buffer || file.buffer.length === 0) {
        throw new Error('Empty file buffer');
      }

      // Create a minimal test image if needed for debugging
      const isTestMode = process.env.NODE_ENV === 'development';
      const uploadBuffer = isTestMode ? Buffer.from(
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
        'base64'
      ) : file.buffer;

      // Upload to Cloudinary with minimal configuration
      const result = await cloudinary.uploader.upload(
        `data:${file.mimetype};base64,${uploadBuffer.toString('base64')}`,
        {
          public_id: uuid,
          resource_type: 'auto'
        }
      );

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
        console.error('Error details:', {
          message: error.message,
          stack: error.stack,
          fileInfo: {
            size: file.buffer?.length,
            type: file.mimetype
          }
        });
      }
      throw new Error(`Failed to upload image to Cloudinary: ${error instanceof Error ? error.message : 'Unknown error'}`);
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

  async getUserByIdentifier(identifier: string): Promise<User | undefined> {
    // Try to find user by username, email, or phone
    const result = await db.select().from(users).where(eq(users.username, identifier));
    if (result.length > 0) return result[0];
    
    const emailResult = await db.select().from(users).where(eq(users.email, identifier));
    if (emailResult.length > 0) return emailResult[0];
    
    const phoneResult = await db.select().from(users).where(eq(users.phone, identifier));
    if (phoneResult.length > 0) return phoneResult[0];
    
    return undefined;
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

      // Build JSONB template_data structure
      const templateData = {
        profile: {
          name: String(insertChannel.name || '').trim(),
          nickname: insertChannel.nickname ? String(insertChannel.nickname).trim() : null,
          logo: logoUrl,
          inviteLink: String(insertChannel.invite_link || '').trim(),
          description: insertChannel.description ? String(insertChannel.description).trim() : null,
          subscribers: Number(insertChannel.subscribers),
        },
        tracking: {
          customPixelId: insertChannel.custom_pixel_id ? String(insertChannel.custom_pixel_id).trim() : null,
          customAccessToken: insertChannel.custom_access_token ? String(insertChannel.custom_access_token).trim() : null,
          customGtmId: insertChannel.custom_gtm_id ? String(insertChannel.custom_gtm_id).trim() : null,
        },
        whatsapp: {
          number: insertChannel.whatsapp_number ? String(insertChannel.whatsapp_number).trim() : null,
          message: insertChannel.whatsapp_message ? String(insertChannel.whatsapp_message).trim() : null,
        }
      };

      // Create channel data with both legacy columns and JSONB (maintain backward compatibility)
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
        custom_gtm_id: insertChannel.custom_gtm_id ? String(insertChannel.custom_gtm_id).trim() : null,
        whatsapp_number: insertChannel.whatsapp_number ? String(insertChannel.whatsapp_number).trim() : null,
        whatsapp_message: insertChannel.whatsapp_message ? String(insertChannel.whatsapp_message).trim() : null,
        deleted: false,
        nickname: insertChannel.nickname ? String(insertChannel.nickname).trim() : null,
        template: insertChannel.template,
        template_data: templateData as any,
        destination: insertChannel.destination || 'telegram',
        destination_id: insertChannel.destination_id, // FK to destinations table
        template_category_id: insertChannel.template_category_id || 1, // Default to Stock Market (id=1)
        template_id: insertChannel.template_id,
      };

      try {
        const [channel] = await db
          .insert(channels)
          .values(channelData)
          .returning();

        console.log('Channel created successfully:', {
          id: channel.id,
          name: channel.name,
          logo: channel.logo,
          template_data: channel.template_data
        });

        return this.mergeChannelData(channel);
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
    // Get the existing channel first
    const [existingChannel] = await db
      .select()
      .from(channels)
      .where(eq(channels.id, channelId));

    if (!existingChannel) {
      throw new Error('Channel not found');
    }

    const updateData: any = { ...channel };
    let logoUrl = existingChannel.logo;

    if (logoFile) {
      console.log('Updating channel with new logo...');
      // Upload new logo to Cloudinary using existing UUID
      logoUrl = await this.uploadImage(logoFile, existingChannel.uuid);
      updateData.logo = logoUrl;
      console.log('New logo uploaded, URL:', logoUrl);
    }

    // Build updated JSONB template_data by merging with existing
    // If template_data is null, seed from legacy columns first
    const existingTemplateData = (existingChannel.template_data || {}) as any;
    const baseProfileData = existingTemplateData.profile || {
      name: existingChannel.name,
      nickname: existingChannel.nickname,
      logo: existingChannel.logo,
      inviteLink: existingChannel.invite_link,
      description: existingChannel.description,
      subscribers: existingChannel.subscribers,
    };
    const baseTrackingData = existingTemplateData.tracking || {
      customPixelId: existingChannel.custom_pixel_id,
      customAccessToken: existingChannel.custom_access_token,
      customGtmId: existingChannel.custom_gtm_id,
    };
    const baseWhatsappData = existingTemplateData.whatsapp || {
      number: existingChannel.whatsapp_number,
      message: existingChannel.whatsapp_message,
    };

    const updatedTemplateData = {
      profile: {
        ...baseProfileData,
        ...(channel.name !== undefined && { name: String(channel.name).trim() }),
        ...(channel.nickname !== undefined && { nickname: channel.nickname ? String(channel.nickname).trim() : null }),
        ...(logoUrl !== existingChannel.logo && { logo: logoUrl }),
        ...(channel.invite_link !== undefined && { inviteLink: String(channel.invite_link).trim() }),
        ...(channel.description !== undefined && { description: channel.description ? String(channel.description).trim() : null }),
        ...(channel.subscribers !== undefined && { subscribers: Number(channel.subscribers) }),
      },
      tracking: {
        ...baseTrackingData,
        ...(channel.custom_pixel_id !== undefined && { customPixelId: channel.custom_pixel_id ? String(channel.custom_pixel_id).trim() : null }),
        ...(channel.custom_access_token !== undefined && { customAccessToken: channel.custom_access_token ? String(channel.custom_access_token).trim() : null }),
        ...(channel.custom_gtm_id !== undefined && { customGtmId: channel.custom_gtm_id ? String(channel.custom_gtm_id).trim() : null }),
      },
      whatsapp: {
        ...baseWhatsappData,
        ...(channel.whatsapp_number !== undefined && { number: channel.whatsapp_number ? String(channel.whatsapp_number).trim() : null }),
        ...(channel.whatsapp_message !== undefined && { message: channel.whatsapp_message ? String(channel.whatsapp_message).trim() : null }),
      }
    };

    updateData.template_data = updatedTemplateData;
    
    // Also update legacy columns for backward compatibility
    if (channel.custom_gtm_id !== undefined) updateData.custom_gtm_id = channel.custom_gtm_id;
    if (channel.whatsapp_number !== undefined) updateData.whatsapp_number = channel.whatsapp_number;
    if (channel.whatsapp_message !== undefined) updateData.whatsapp_message = channel.whatsapp_message;

    const [updatedChannel] = await db
      .update(channels)
      .set(updateData)
      .where(eq(channels.id, channelId))
      .returning();

    return this.mergeChannelData(updatedChannel);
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

    // Merge JSONB data with channel
    return channel ? this.mergeChannelData(channel) : undefined;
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

    // Merge JSONB data for all channels
    return userChannels.map(channel => this.mergeChannelData(channel));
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

  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const [newSubmission] = await db
      .insert(contactSubmissions)
      .values(submission)
      .returning();
    return newSubmission;
  }

  async getTemplateCategories(): Promise<TemplateCategory[]> {
    const categories = await db
      .select()
      .from(templateCategories)
      .orderBy(templateCategories.sortOrder);
    return categories;
  }

  async getTemplates(categoryId?: number): Promise<Template[]> {
    if (categoryId) {
      const templatesData = await db
        .select()
        .from(templates)
        .where(and(eq(templates.categoryId, categoryId), eq(templates.isActive, true)))
        .orderBy(templates.sortOrder);
      return templatesData;
    } else {
      const templatesData = await db
        .select()
        .from(templates)
        .where(eq(templates.isActive, true))
        .orderBy(templates.sortOrder);
      return templatesData;
    }
  }

  async getDestinations(): Promise<Destination[]> {
    const destinationsData = await db
      .select()
      .from(destinations)
      .where(eq(destinations.isActive, true))
      .orderBy(destinations.sortOrder);
    return destinationsData;
  }

  async getUserByApiKey(apiKey: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.apiKey, apiKey));
    return user;
  }

  async updateUserPassword(userId: number, hashedPassword: string): Promise<User> {
    console.log('\n=== Update User Password Debug ===');
    console.log('Updating password for user:', userId);

    try {
      const [updatedUser] = await db
        .update(users)
        .set({ password: hashedPassword })
        .where(eq(users.id, userId))
        .returning();

      console.log('✅ Password updated successfully for user:', updatedUser.username);
      return updatedUser;
    } catch (error) {
      console.error('❌ Failed to update password:', error);
      throw new Error('Failed to update password');
    }
  }

  async setLegacyPasswordFlag(userId: number, isLegacy: boolean): Promise<void> {
    // Note: legacy_password field is not in the schema, this is just a placeholder
    // You may need to add this field to the users table if needed
    try {
      console.log(`✅ Legacy password flag would be set to ${isLegacy} for user ${userId}`);
      // Commented out until legacy_password is added to the schema
      /* 
      await db
        .update(users)
        .set({ legacy_password: isLegacy })
        .where(eq(users.id, userId));
      */
    } catch (error) {
      console.error('❌ Failed to set legacy password flag:', error);
      throw new Error('Failed to update legacy password flag');
    }
  }

  async updateAgencyInfo(userId: number, agencyName: string, agencyUrl: string, agencyFooterPrefix?: string): Promise<User> {
    console.log('\n=== Update Agency Info Debug ===');
    console.log('Updating agency info for user:', userId);
    console.log('New agency name:', agencyName);
    console.log('New agency URL:', agencyUrl);
    console.log('New footer prefix:', agencyFooterPrefix);

    try {
      const [updatedUser] = await db
        .update(users)
        .set({ 
          agencyName: agencyName.trim(),
          agencyUrl: agencyUrl.trim(),
          agencyFooterPrefix: agencyFooterPrefix ? agencyFooterPrefix.trim() : 'Managed By'
        })
        .where(eq(users.id, userId))
        .returning();

      console.log('✅ Agency info updated successfully for user:', updatedUser.username);
      return updatedUser;
    } catch (error) {
      console.error('❌ Failed to update agency info:', error);
      throw new Error('Failed to update agency information');
    }
  }

  async verifyPassword(username: string, password: string): Promise<boolean> {
    const user = await this.getUserByUsername(username);
    if (!user) return false;

    try {
      const scrypt = await import('crypto').then(m => m.scrypt);
      const timingSafeEqual = await import('crypto').then(m => m.timingSafeEqual);

      return new Promise((resolve, reject) => {
        const [salt, key] = user.password.split(':');
        const keyBuffer = Buffer.from(key, 'hex');

        scrypt(password, salt, 64, (err, derivedKey) => {
          if (err) reject(err);
          resolve(timingSafeEqual(keyBuffer, derivedKey));
        });
      });
    } catch (error) {
      console.error('❌ Password verification error:', error);
      return false;
    }
  }

  async updateUserSettings(userId: number, settings: { userPixelId?: string; userAccessToken?: string; gtmContainerId?: string }): Promise<User> {
    console.log('\n=== Update User Settings Debug ===');
    console.log('Updating tracking settings for user:', userId);

    try {
      const [updatedUser] = await db
        .update(users)
        .set({
          userPixelId: settings.userPixelId,
          userAccessToken: settings.userAccessToken,
          gtmContainerId: settings.gtmContainerId
        })
        .where(eq(users.id, userId))
        .returning();

      console.log('✅ User settings updated successfully');
      return updatedUser;
    } catch (error) {
      console.error('❌ Failed to update user settings:', error);
      throw new Error('Failed to update user settings');
    }
  }
}

export const storage = new DatabaseStorage();