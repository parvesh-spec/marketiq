import { pgTable, text, serial, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { TEMPLATE_TYPES, type TemplateName } from "./templates";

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
  template: text("template").notNull()
});

export const insertChannelSchema = createInsertSchema(channels)
  .pick({
    name: true,
    subscribers: true,
    invite_link: true,
    description: true,
    custom_pixel_id: true,
    custom_access_token: true,
    nickname: true,
    template: true
  })
  .extend({
    subscribers: z.coerce.number().min(0),
    description: z.string().optional(),
    logo: z.any().optional(),
    custom_pixel_id: z.string().optional(),
    custom_access_token: z.string().optional(),
    nickname: z.string().optional(),
    // Use exact template types from shared definition
    template: z.enum(TEMPLATE_TYPES)
  });

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  role: true
});

export const loginUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true
});

export const insertPixelSettingsSchema = createInsertSchema(pixelSettings)
  .pick({
    pixelId: true,
    accessToken: true
  });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type LoginUser = z.infer<typeof loginUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertPixelSettings = z.infer<typeof insertPixelSettingsSchema>;
export type PixelSettings = typeof pixelSettings.$inferSelect;
export type InsertChannel = z.infer<typeof insertChannelSchema>;
export type Channel = typeof channels.$inferSelect;