import { storage } from "./storage";
import { DEFAULT_TEMPLATE } from "@shared/templates";
import type { InsertChannel } from "@shared/schema";

async function testCloudinaryIntegration() {
  console.log('\n=== Test Cloudinary Integration ===');
  console.log('CLOUDINARY_URL format:', process.env.CLOUDINARY_URL?.replace(/\/.*@/, '/***@'));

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
    description: "Testing Cloudinary integration",
    template: DEFAULT_TEMPLATE,
    nickname: "test",
    custom_pixel_id: undefined,
    custom_access_token: undefined
  };

  try {
    console.log('Creating test channel with image...');
    
    // Create channel with test image
    const userId = 1; // Use an existing user ID
    const channel = await storage.createChannel(testChannel, userId, testFile);

    console.log('\nChannel created successfully:', {
      id: channel.id,
      name: channel.name,
      logo: channel.logo // This should be a Cloudinary URL
    });

  } catch (error) {
    console.error('\nTest failed:', error);
    if (error instanceof Error) {
      console.error('Error details:', {
        message: error.message,
        stack: error.stack
      });
    }
  }
}

testCloudinaryIntegration().catch(console.error);
