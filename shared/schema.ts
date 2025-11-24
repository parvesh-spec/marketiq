import { pgTable, text, serial, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { TEMPLATE_TYPES } from "./templates";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email"),
  phone: text("phone"),
  name: text("name"),
  password: text("password").notNull(),
  role: text("role").notNull().default("employee"),
  isActive: boolean("is_active").notNull().default(true),
  apiKey: text("api_key").unique(), // Added API key field
  agencyName: text("agency_name").default("MarketIQ"),
  agencyUrl: text("agency_url"),
  agencyFooterPrefix: text("agency_footer_prefix").default("Managed By"),
  // User-level tracking settings
  userPixelId: text("user_pixel_id"),
  userAccessToken: text("user_access_token"),
  gtmContainerId: text("gtm_container_id")
});

export const pixelSettings = pgTable("pixels_settings", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  pixelId: text("pixel_id").notNull(),
  accessToken: text("access_token").notNull(),
  createdAt: timestamp("created_at").defaultNow()
});

export const channels = pgTable("channels", {
  id: serial("id").primaryKey(),
  uuid: text("uuid").notNull(),
  name: text("name").notNull(),
  nickname: text("nickname"),
  subscribers: integer("subscribers").notNull(),
  logo: text("logo").notNull(), // Store image as data URL
  invite_link: text("invite_link").notNull(),
  description: text("description"),
  created_at: timestamp("created_at").defaultNow(),
  user_id: integer("user_id").notNull(),
  custom_pixel_id: text("custom_pixel_id"),
  custom_access_token: text("custom_access_token"),
  custom_gtm_id: text("custom_gtm_id"),
  deleted: boolean("deleted").notNull().default(false),
  template: text("template").notNull(), // Legacy - will be removed after migration
  destination: text("destination").notNull().default("telegram"), // Legacy - will be removed after migration
  whatsapp_number: text("whatsapp_number"),
  whatsapp_message: text("whatsapp_message"),
  template_data: jsonb("template_data"),
  template_id: integer("template_id"), // FK to templates - nullable for backward compatibility
  template_category_id: integer("template_category_id"), // FK to template_categories - nullable for backward compatibility
  destination_id: integer("destination_id") // FK to destinations - nullable for backward compatibility
});

export const contactSubmissions = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  service: text("service"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow()
});

export const templateCategories = pgTable("template_categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  icon: text("icon"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow()
});

export const destinations = pgTable("destinations", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  icon: text("icon"),
  sortOrder: integer("sort_order").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow()
});

export const templates = pgTable("templates", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  categoryId: integer("category_id").notNull(),
  destination: text("destination").notNull().default("telegram"), // Legacy - will be removed after migration
  destinationId: integer("destination_id"), // FK to destinations - nullable during migration
  thumbnail: text("thumbnail"),
  defaultTemplateData: jsonb("default_template_data"), // Form field config: { formFields: [{ key, label, type, required }] }
  features: text("features").array(),
  isActive: boolean("is_active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow()
});

// Create base schema from database table and extend with validations
const baseChannelSchema = createInsertSchema(channels, {
  name: z.string().min(1, "Business name is required"),
  nickname: z.string().optional(),
  subscribers: z.coerce.number().optional(),
  invite_link: z.string().optional(),
  description: z.string().optional(),
  custom_pixel_id: z.string().optional(),
  custom_access_token: z.string().optional(),
  custom_gtm_id: z.string().optional(),
  template: z.enum(TEMPLATE_TYPES),
  destination: z.enum(["telegram", "whatsapp", "form"]),
  whatsapp_number: z.string().optional(),
  whatsapp_message: z.string().optional(),
  template_data: z.any().optional(),
  template_id: z.coerce.number().optional(),
  template_category_id: z.coerce.number().optional(),
  destination_id: z.coerce.number().optional()
}).omit({
  id: true,
  uuid: true,
  logo: true,
  created_at: true,
  user_id: true,
  deleted: true
});

export const insertChannelSchema = baseChannelSchema.superRefine((data, ctx) => {
  // Telegram destination requires subscribers and invite_link
  if (data.destination === "telegram") {
    if (!data.subscribers || data.subscribers < 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Subscribers count is required for Telegram",
        path: ["subscribers"]
      });
    }
    if (!data.invite_link || data.invite_link.trim().length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Invite link is required for Telegram",
        path: ["invite_link"]
      });
    }
  }
  
  // WhatsApp destination doesn't require nickname, subscribers, or invite_link
  // But name and logo are always required (handled by base schema)
});

export const insertUserSchema = z.object({
  username: z.string().min(1,"Username is required"),
  email: z.string().optional(),
  phone: z.string().optional(),
  name: z.string().optional(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.string().optional(),
  apiKey: z.string().optional(),
  agencyName: z.string().optional(),
  agencyUrl: z.string().optional(),
  agencyFooterPrefix: z.string().optional()
});

export const updateUserSettingsSchema = z.object({
  userPixelId: z.string().optional(),
  userAccessToken: z.string().optional(),
  gtmContainerId: z.string().optional()
});

export const loginUserSchema = z.object({
  username: z.string().min(1,"Username is required"),
  password: z.string().min(8, "Password must be at least 8 characters")
});

export const insertPixelSettingsSchema = z.object({
  pixelId: z.string().min(1, "Pixel ID is required"),
  accessToken: z.string().min(1, "Access token is required")
});

export const insertContactSubmissionSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(1, "Message is required")
});

// Update channel schema (partial version of base schema for PATCH requests)
export const updateChannelSchema = baseChannelSchema.partial();

// Destinations schema
export const insertDestinationSchema = createInsertSchema(destinations, {
  slug: z.string().min(1, "Slug is required"),
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  icon: z.string().optional(),
  sortOrder: z.coerce.number().default(0),
  isActive: z.boolean().default(true)
}).omit({
  id: true,
  createdAt: true
});

// Template category and template schemas
export const insertTemplateCategorySchema = createInsertSchema(templateCategories, {
  slug: z.string().min(1, "Slug is required"),
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  icon: z.string().optional(),
  sortOrder: z.coerce.number().default(0)
}).omit({
  id: true,
  createdAt: true
});

export const insertTemplateSchema = createInsertSchema(templates, {
  slug: z.string().min(1, "Slug is required"),
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  categoryId: z.coerce.number().min(1, "Category is required"),
  destination: z.enum(["telegram", "whatsapp", "form"]),
  destinationId: z.coerce.number().optional(),
  thumbnail: z.string().optional(),
  defaultTemplateData: z.any().optional(),
  features: z.array(z.string()).optional(),
  isActive: z.boolean().default(true),
  sortOrder: z.coerce.number().default(0)
}).omit({
  id: true,
  createdAt: true
});

// Export types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type LoginUser = z.infer<typeof loginUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertPixelSettings = z.infer<typeof insertPixelSettingsSchema>;
export type UpdateUserSettings = z.infer<typeof updateUserSettingsSchema>;
export type InsertChannel = z.infer<typeof insertChannelSchema>;
export type UpdateChannel = z.infer<typeof updateChannelSchema>;
export type Channel = typeof channels.$inferSelect;
export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type Destination = typeof destinations.$inferSelect;
export type TemplateCategory = typeof templateCategories.$inferSelect;
export type Template = typeof templates.$inferSelect;
export type InsertDestination = z.infer<typeof insertDestinationSchema>;
export type InsertTemplateCategory = z.infer<typeof insertTemplateCategorySchema>;
export type InsertTemplate = z.infer<typeof insertTemplateSchema>;

// JSONB Template Data Structure
export const templateDataSchema = z.object({
  profile: z.object({
    name: z.string(),
    nickname: z.string().nullable().optional(),
    logo: z.string(),
    inviteLink: z.string(),
    description: z.string().nullable().optional(),
    subscribers: z.number(),
  }),
  tracking: z.object({
    customPixelId: z.string().nullable().optional(),
    customAccessToken: z.string().nullable().optional(),
    customGtmId: z.string().nullable().optional(),
  }).optional(),
  whatsapp: z.object({
    number: z.string().nullable().optional(),
    message: z.string().nullable().optional(),
  }).optional(),
});

export type TemplateData = z.infer<typeof templateDataSchema>;