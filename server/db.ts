import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";
import NodeCache from "node-cache";
import { log } from "./vite";
import crypto from 'crypto';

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

// Password hashing function
function hashPassword(password: string): string {
  const salt = crypto.randomBytes(32).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
  return `${hash}.${salt}`;
}

// Password verification function
export function verifyPassword(storedPassword: string, suppliedPassword: string): boolean {
  const [hashedPassword, salt] = storedPassword.split('.');
  const suppliedHash = crypto.pbkdf2Sync(suppliedPassword, salt, 10000, 64, 'sha512').toString('hex');
  return hashedPassword === suppliedHash;
}

// Initialize database schema and admin user
async function initializeDatabase() {
  try {
    const client = await pool.connect();
    try {
      // Create tables
      await client.query(`
        CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          username TEXT NOT NULL UNIQUE,
          password TEXT NOT NULL,
          role TEXT NOT NULL DEFAULT 'employee',
          is_active BOOLEAN NOT NULL DEFAULT true
        );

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
      `);

      // Create admin user if not exists with hashed password
      const hashedPassword = hashPassword('Auvoto@1234');
      await client.query(`
        INSERT INTO users (username, password, role)
        SELECT 'auvoto', $1, 'admin'
        WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'auvoto');
      `, [hashedPassword]);

      log("✅ Database initialized successfully");
    } finally {
      client.release();
    }
  } catch (err) {
    log("❌ Failed to initialize database:", err);
    throw err;
  }
}

// Add error handler
pool.on('error', (err) => {
  log('Unexpected error on idle client:', err);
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
    log('Failed to establish initial database connection:', err);
    throw err;
  });

export const db = drizzle(pool, { schema });