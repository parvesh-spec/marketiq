import { pgTable, text, serial, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("employee"),
  isActive: boolean("is_active").notNull().default(true),
});

export const pixelSettings = pgTable("pixels_settings", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  pixelId: text("pixel_id").notNull(),
  accessToken: text("access_token").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const channels = pgTable("channels", {
  id: serial("id").primaryKey(),
  uuid: text("uuid").notNull().unique(),
  name: text("name").notNull(),
  nickname: text("nickname"),
  subscribers: integer("subscribers").notNull(),
  logo: text("logo").notNull(),
  inviteLink: text("invite_link").notNull(),
  description: text("description").default("👨🏻‍🏫 Start Your Profitable Journey with NISM Registered research analyst\n\nIndia's Best Channel For Option Trading\n\n✅ 👇🏻Click on the below link Before it Expires 👇🏻"),
  createdAt: timestamp("created_at").defaultNow(),
  userId: integer("user_id").notNull(),
  customPixelId: text("custom_pixel_id"),
  customAccessToken: text("custom_access_token"),
  deleted: boolean("deleted").notNull().default(false),
  template: text("template").default("default"), // Added template field with default template
});

// Schemas remain unchanged except for adding template to insertChannelSchema
export const insertChannelSchema = createInsertSchema(channels)
  .pick({
    name: true,
    subscribers: true, 
    inviteLink: true,
    description: true,
    customPixelId: true,
    customAccessToken: true,
    nickname: true,
    template: true, // Added template to schema
  })
  .extend({
    subscribers: z.coerce.number().min(0),
    description: z.string().optional(),
    logo: z.any(),
    customPixelId: z.string().optional(),
    customAccessToken: z.string().optional(),
    nickname: z.string().optional(),
    template: z.enum(["default", "modern", "minimal", "professional", "dark"]).default("default"), // Added template validation
  });

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  role: true,
});

export const loginUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertPixelSettingsSchema = createInsertSchema(pixelSettings)
  .pick({
    pixelId: true,
    accessToken: true,
  });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type LoginUser = z.infer<typeof loginUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertPixelSettings = z.infer<typeof insertPixelSettingsSchema>;
export type PixelSettings = typeof pixelSettings.$inferSelect;
export type InsertChannel = z.infer<typeof insertChannelSchema>;
export type Channel = typeof channels.$inferSelect;