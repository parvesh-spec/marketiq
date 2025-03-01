import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";
import NodeCache from "node-cache";  // Changed to default import
import { log } from "./vite"; // Assuming this log function exists.  If not, a replacement will be needed.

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
  max: 10, // Maximum number of clients
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 5000, // Return an error after 5 seconds if connection could not be established
};

log("Initializing database connection pool...");

// Create database connection
export const pool = new Pool(poolConfig);

// Add error handler
pool.on('error', (err) => {
  log('Unexpected error on idle client', err.toString());
  if (err.stack) {
    log(err.stack);
  }
  process.exit(-1);
});

// Add connect listener
pool.on('connect', () => {
  log('New database connection established');
});

// Test database connection
pool.connect()
  .then(client => {
    log('Initial database connection successful');
    client.release();
  })
  .catch(err => {
    log('Failed to establish initial database connection:', err);
    throw err;
  });

export const db = drizzle(pool, { schema });