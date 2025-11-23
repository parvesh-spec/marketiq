// Define types used across the application

// Define PixelSettings type
export interface PixelSettings {
  id: number;
  userId: number;
  pixelId: string;
  accessToken: string;
  createdAt: Date | null;
}