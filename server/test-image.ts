import { storage } from "./storage";
import { DEFAULT_TEMPLATE } from "@shared/templates";
import type { InsertChannel } from "@shared/schema";
import { db } from "./db";
import { channels } from "@shared/schema";
import { eq } from "drizzle-orm";

async function testImageStorage() {
  console.log('\n=== Test Image Storage ===');

  // Create test file data (a small red square as PNG)
  const testFile = {
    buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAXDIBKE0DHxgljNBAAO9TXL0Y4OHwAAAABJRU5ErkJggg==', 'base64'),
    originalname: 'red-square.png',
    fieldname: 'logo',
    encoding: '7bit',
    mimetype: 'image/png',
    size: 85
  } as Express.Multer.File;

  // Create test channel data
  const testChannel: InsertChannel = {
    name: "Test Image Channel",
    subscribers: 100,
    invite_link: "https://t.me/test",
    description: "Testing image storage",
    template: DEFAULT_TEMPLATE,
    nickname: "test",
    custom_pixel_id: undefined,
    custom_access_token: undefined
  };

  try {
    // Create channel with test image
    const userId = 1; // Use an existing user ID
    const channel = await storage.createChannel(testChannel, userId, testFile);
    console.log('Channel created successfully:', {
      id: channel.id,
      name: channel.name
    });

    // Query the database to show the stored image data
    const [storedChannel] = await db
      .select()
      .from(channels)
      .where(eq(channels.id, channel.id));

    console.log('\nStored channel data:');
    console.log('- ID:', storedChannel.id);
    console.log('- Name:', storedChannel.name);
    console.log('- Logo starts with:', storedChannel.logo.substring(0, 50) + '...');
    console.log('- Logo is a data URL:', storedChannel.logo.startsWith('data:image/'));
    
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
