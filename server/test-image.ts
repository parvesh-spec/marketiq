import { storage } from "./storage";
import { DEFAULT_TEMPLATE } from "@shared/templates";
import type { InsertChannel } from "@shared/schema";
//import { db } from "./db"; // Removed as per edited code. Database query is no longer needed.
//import { channels } from "@shared/schema"; // Removed as per edited code
//import { eq } from "drizzle-orm"; // Removed as per edited code

async function testImageStorage() {
  console.log('\n=== Test Cloudinary Image Storage ===');

  // Create test file data
  const testFile = {
    buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAXDIBKE0DHxgljNBAAO9TXL0Y4OHwAAAABJRU5ErkJggg==', 'base64'),
    originalname: 'test-logo.png',
    fieldname: 'logo',
    encoding: '7bit',
    mimetype: 'image/png',
    size: 85
  } as Express.Multer.File;

  // Create test channel data
  const testChannel: InsertChannel = {
    name: "Test Cloudinary Channel",
    subscribers: 100,
    invite_link: "https://t.me/test",
    description: "Testing Cloudinary image storage",
    template: DEFAULT_TEMPLATE,
    nickname: "test",
    custom_pixel_id: undefined,
    custom_access_token: undefined
  };

  try {
    // Create channel with test image
    const userId = 1; // Use an existing user ID
    const channel = await storage.createChannel(testChannel, userId, testFile);

    console.log('Channel created successfully with Cloudinary image:', {
      id: channel.id,
      name: channel.name,
      logo: channel.logo // This should now be a Cloudinary URL
    });

  } catch (error) {
    console.error('Test failed:', error);
    if (error instanceof Error) {
      console.error('Error details:', {
        message: error.message,
        stack: error.stack
      });
    }
  }
}

testImageStorage().catch(console.error);