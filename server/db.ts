import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";
import NodeCache from "node-cache";
import { log } from "./vite";
import { hashPassword } from "./auth";  // Import hashPassword from auth.ts

neonConfig.webSocketConstructor = ws;

// Ensure DATABASE_URL is present
if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL environment variable is required.\nPlease add it to your .env file",
  );
}

// Create cache instance with 5 minutes TTL
export const cache = new NodeCache({ 
  stdTTL: 300,
  checkperiod: 320,
  useClones: false
});

// Optimize pool settings
const poolConfig = {
  connectionString: process.env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
};

log("Initializing database connection pool...");

// Create database connection
export const pool = new Pool(poolConfig);

// Initialize database schema and admin user
async function initializeDatabase() {
  try {
    log("Starting database initialization...");
    const client = await pool.connect();
    try {
      log("Creating tables if they don't exist...");
      // Create tables
      await client.query(`
        CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          username TEXT NOT NULL UNIQUE,
          password TEXT NOT NULL,
          role TEXT NOT NULL DEFAULT 'employee',
          is_active BOOLEAN NOT NULL DEFAULT true
        );
        
        -- Add new columns if they don't exist
        DO $$ 
        BEGIN
          IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='users' AND column_name='email') THEN
            ALTER TABLE users ADD COLUMN email TEXT;
          END IF;
          IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='users' AND column_name='phone') THEN
            ALTER TABLE users ADD COLUMN phone TEXT;
          END IF;
          IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='users' AND column_name='name') THEN
            ALTER TABLE users ADD COLUMN name TEXT;
          END IF;
        END $$;

        CREATE TABLE IF NOT EXISTS pixels_settings (
          id SERIAL PRIMARY KEY,
          user_id INTEGER NOT NULL,
          pixel_id TEXT NOT NULL,
          access_token TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS channels (
          id SERIAL PRIMARY KEY,
          uuid TEXT NOT NULL,
          name TEXT NOT NULL,
          nickname TEXT,
          subscribers INTEGER NOT NULL,
          logo TEXT NOT NULL,
          invite_link TEXT NOT NULL,
          description TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          user_id INTEGER NOT NULL,
          custom_pixel_id TEXT,
          custom_access_token TEXT,
          deleted BOOLEAN NOT NULL DEFAULT false,
          template TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS contact_submissions (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT,
          service TEXT,
          message TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);
      log("✅ Tables created successfully");

      // Create admin user if not exists with securely hashed password
      log("Creating admin user if it doesn't exist...");
      const hashedPassword = await hashPassword('Auvoto@1234');
      await client.query(`
        INSERT INTO users (username, password, role)
        SELECT 'auvoto', $1, 'admin'
        WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'auvoto');
      `, [hashedPassword]);
      log("✅ Admin user setup complete");

      log("✅ Database initialized successfully");
    } finally {
      client.release();
    }
  } catch (err) {
    log("❌ Failed to initialize database:", err instanceof Error ? err.message : String(err));
    throw err;
  }
}

// Add error handler
pool.on('error', (err) => {
  log('Unexpected error on idle client:', err instanceof Error ? err.message : String(err));
  process.exit(-1);
});

// Add connect listener
pool.on('connect', () => {
  log('New database connection established');
});

// Test database connection and initialize
pool.connect()
  .then(async client => {
    log('Initial database connection successful');
    client.release();
    await initializeDatabase();
  })
  .catch(err => {
    log('Failed to establish initial database connection:', err instanceof Error ? err.message : String(err));
    throw err;
  });

export const db = drizzle(pool, { schema });