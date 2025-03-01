import { pgTable, text, serial, integer, timestamp, boolean, varchar, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { TEMPLATE_TYPES } from "./templates";

// Session table definition to preserve existing session data
export const sessions = pgTable("session", {
  sid: varchar("sid").primaryKey(),
  sess: json("sess").notNull(),
  expire: timestamp("expire", { precision: 6 }).notNull()
});

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("employee"),
  isActive: boolean("is_active").notNull().default(true)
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
  logo: text("logo").notNull(),
  invite_link: text("invite_link").notNull(),
  description: text("description"),
  created_at: timestamp("created_at").defaultNow(),
  user_id: integer("user_id").notNull(),
  custom_pixel_id: text("custom_pixel_id"),
  custom_access_token: text("custom_access_token"),
  deleted: boolean("deleted").notNull().default(false),
  template: text("template").notNull().default("default") 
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
  role: z.string().optional()
});

export const loginUserSchema = z.object({
  username: z.string().min(1,"Username is required"),
  password: z.string().min(8, "Password must be at least 8 characters")
});

export const insertPixelSettingsSchema = z.object({
  pixelId: z.string().min(1, "Pixel ID is required"),
  accessToken: z.string().min(1, "Access token is required")
});

// Export types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type LoginUser = z.infer<typeof loginUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertPixelSettings = z.infer<typeof insertPixelSettingsSchema>;
export type InsertChannel = z.infer<typeof insertChannelSchema>;
export type Channel = typeof channels.$inferSelect;
export type Session = typeof sessions.$inferSelect;