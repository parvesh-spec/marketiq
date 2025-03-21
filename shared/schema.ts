import { pgTable, text, serial, integer, timestamp, boolean, varchar, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { TEMPLATE_TYPES } from "./templates";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("employee"),
  isActive: boolean("is_active").notNull().default(true),
  apiKey: text("api_key").unique() // Added API key field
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
  deleted: boolean("deleted").notNull().default(false),
  template: text("template").notNull()
});

// Visa agency details table
export const visaAgencyDetails = pgTable("visa_agency_details", {
  id: serial("id").primaryKey(),
  channel_id: integer("channel_id").notNull(), // Reference to the channels table
  company_name: text("company_name").notNull(), // Company name (required)
  whatsapp_number: text("whatsapp_number").notNull(), // WhatsApp number with country code (required)
  logo: text("logo").notNull(), // Company logo (required)
  visa_types: json("visa_types").notNull(), // JSON array of visa types offered (required)
  destination_countries: json("destination_countries").notNull(), // JSON array of countries (required)
  
  // Optional fields
  office_address: text("office_address"), // Physical address of the agency
  business_hours: text("business_hours"), // Business hours as text
  success_rate: integer("success_rate"), // Success rate percentage
  established_year: integer("established_year"), // Year the agency was established
  description: text("description"), // Agency description
  nickname: text("nickname"), // Agency nickname
  verified: boolean("verified").notNull().default(false), // Whether the agency is verified
  custom_pixel_id: text("custom_pixel_id"), // Custom Facebook Pixel ID
  custom_access_token: text("custom_access_token"), // Custom Facebook Access Token
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow()
});

// Create base schema from database table and extend with validations
export const insertChannelSchema = createInsertSchema(channels, {
  name: z.string().min(1, "Name is required"),
  nickname: z.string().optional(),
  subscribers: z.coerce.number().min(0),
  invite_link: z.string().min(1, "Invite link is required"),
  description: z.string().optional(),
  custom_pixel_id: z.string().optional(),
  custom_access_token: z.string().optional(),
  template: z.enum(TEMPLATE_TYPES)
}).omit({
  id: true,
  uuid: true,
  logo: true,
  created_at: true,
  user_id: true,
  deleted: true
});

export const insertUserSchema = z.object({
  username: z.string().min(1,"Username is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.string().optional(),
  apiKey: z.string().optional()
});

export const loginUserSchema = z.object({
  username: z.string().min(1,"Username is required"),
  password: z.string().min(8, "Password must be at least 8 characters")
});

export const insertPixelSettingsSchema = z.object({
  pixelId: z.string().min(1, "Pixel ID is required"),
  accessToken: z.string().min(1, "Access token is required")
});

// Create schema for visa agency details
export const insertVisaAgencyDetailsSchema = createInsertSchema(visaAgencyDetails, {
  // Required fields
  company_name: z.string().min(1, "Company name is required"),
  whatsapp_number: z.string().min(10, "WhatsApp number is required"),
  logo: z.string().min(1, "Logo is required"),
  visa_types: z.array(z.string()).min(1, "At least one visa type is required"),
  destination_countries: z.array(z.string()).min(1, "At least one destination country is required"),
  
  // Optional fields
  office_address: z.string().optional(),
  business_hours: z.string().optional(),
  success_rate: z.coerce.number().min(0).max(100).optional(),
  established_year: z.coerce.number().optional(),
  description: z.string().optional(),
  nickname: z.string().optional(),
  verified: z.boolean().optional(),
  custom_pixel_id: z.string().optional(),
  custom_access_token: z.string().optional()
}).omit({
  id: true,
  channel_id: true,
  created_at: true,
  updated_at: true
});

// Export types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type LoginUser = z.infer<typeof loginUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertPixelSettings = z.infer<typeof insertPixelSettingsSchema>;
export type InsertChannel = z.infer<typeof insertChannelSchema>;
export type Channel = typeof channels.$inferSelect;
export type InsertVisaAgencyDetails = z.infer<typeof insertVisaAgencyDetailsSchema>;
export type VisaAgencyDetails = typeof visaAgencyDetails.$inferSelect;