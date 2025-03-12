import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { join } from "path";
import { existsSync, mkdirSync } from "fs";
import { pool } from "./db";
import templatesRouter from "./routes/templates";
import externalRouter from "./routes/external";
import { createServer } from "http";

const app = express();

// Essential environment checks
if (!process.env.DATABASE_URL || !process.env.SESSION_SECRET) {
  log("❌ Missing required environment variables");
  process.exit(1);
}

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Create necessary directories
const uploadsPath = join(process.cwd(), 'uploads');
const logosPath = join(uploadsPath, 'logos');

try {
  if (!existsSync(uploadsPath)) {
    mkdirSync(uploadsPath, { recursive: true });
    log("✅ Created uploads directory");
  }
  if (!existsSync(logosPath)) {
    mkdirSync(logosPath, { recursive: true });
    log("✅ Created logos directory");
  }
} catch (err) {
  log(`❌ Error creating directories: ${err}`);
}

// Serve static files with proper caching
app.use('/uploads', express.static(uploadsPath, {
  maxAge: '7d',
  etag: true,
  lastModified: true,
  setHeaders: (res) => {
    res.setHeader('Cache-Control', 'public, max-age=604800, immutable');
    res.setHeader('Access-Control-Allow-Origin', '*');
  }
}));

// Register routes
app.use('/api/templates', templatesRouter);
app.use('/api/external', externalRouter);

// Minimal logging middleware for API calls
app.use((req, res, next) => {
  if (req.path.startsWith("/api") || req.path.startsWith("/uploads")) {
    const start = Date.now();
    res.on("finish", () => {
      const duration = Date.now() - start;
      log(`${req.method} ${req.path} ${res.statusCode} ${duration}ms`);
    });
  }
  next();
});

let server: any = null;

// Graceful shutdown handler
async function gracefulShutdown(signal: string) {
  log(`Received ${signal}. Starting graceful shutdown...`);

  if (server) {
    log("Closing HTTP server...");
    await new Promise<void>((resolve) => {
      server.close(() => {
        log("HTTP server closed.");
        resolve();
      });
    });
  }

  if (pool) {
    log("Closing database pool...");
    await pool.end();
    log("Database pool closed.");
  }

  log("Graceful shutdown complete.");
  process.exit(0);
}

async function startServer(): Promise<void> {
  try {
    log("Starting server initialization...");
    server = await registerRoutes(app);

    // Error handling middleware
    app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";
      res.status(status).json({ message });
      log(`❌ Error: ${err.message}`);
    });

    // Setup environment-specific middleware
    if (app.get("env") === "development") {
      log("Setting up Vite middleware...");
      await setupVite(app, server);
      log("✅ Vite middleware setup complete");
    } else {
      serveStatic(app);
    }

    const PORT = process.env.NODE_ENV === "development" 
      ? (process.env.PORT || 3000)
      : 5000;
    log(`Attempting to start server on port ${PORT}...`);

    server.listen(PORT, "0.0.0.0", () => {
      log(`✅ Server running on port ${PORT}`);
    });

    // Handle server errors
    server.on('error', (error: any) => {
      log("=== Server Error ===");
      log(`❌ Error: ${error.message}`);
      if (error.code === 'EADDRINUSE') {
        log(`❌ Port ${PORT} is already in use. Please stop any other running server.`);
      }
      process.exit(1);
    });

  } catch (error) {
    log(`❌ Server startup error: ${error}`);
    process.exit(1);
  }
}

// Setup signal handlers
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Handle uncaught errors
process.on('uncaughtException', (error) => {
  log(`❌ Uncaught Exception: ${error.message}`);
  gracefulShutdown('uncaughtException');
});

process.on('unhandledRejection', (reason) => {
  log(`❌ Unhandled Rejection: ${reason}`);
  gracefulShutdown('unhandledRejection');
});

startServer();