import { storage } from "./storage";
import { DEFAULT_TEMPLATE } from "@shared/templates";
import type { InsertChannel } from "@shared/schema";

async function testChannelCreation() {
  console.log('\n=== Test Channel Creation ===');

  // Create test file data
  const testFile = {
    buffer: Buffer.from('test'),
    originalname: 'test.png',
    fieldname: 'logo',
    encoding: '7bit',
    mimetype: 'image/png',
    size: 4
  } as Express.Multer.File;

  // Create test channel data
  const testChannel: InsertChannel = {
    name: "Test Channel",
    subscribers: 100,
    invite_link: "https://t.me/test",
    description: "Test description",
    template: DEFAULT_TEMPLATE,
    nickname: "test",
    custom_pixel_id: undefined,
    custom_access_token: undefined
  };

  console.log('Test data:', {
    channel: testChannel,
    template: testChannel.template,
    templateType: typeof testChannel.template
  });

  try {
    // Use a known valid user ID (auvoto's ID is 5)
    const userId = 5;
    const channel = await storage.createChannel(testChannel, userId, testFile);
    console.log('Channel created successfully:', channel);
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

testChannelCreation().catch(console.error);