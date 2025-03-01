import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { join } from "path";
import { existsSync } from "fs";
import { pool } from "./db";
import templatesRouter from "./routes/templates";
import { createServer } from "http";

const app = express();

// Essential environment checks
if (!process.env.DATABASE_URL || !process.env.SESSION_SECRET) {
  log("❌ Missing required environment variables");
  process.exit(1);
}

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Register template routes
app.use('/api/templates', templatesRouter);

// Serve uploaded files
const uploadsPath = join(process.cwd(), 'uploads');
app.use('/uploads', express.static(uploadsPath));

// Minimal logging middleware for API calls
app.use((req, res, next) => {
  if (req.path.startsWith("/api")) {
    const start = Date.now();
    res.on("finish", () => {
      const duration = Date.now() - start;
      log(`${req.method} ${req.path} ${res.statusCode} ${duration}ms`);
    });
  }
  next();
});

let server: any = null;

// Add a utility function to check if port is in use
async function isPortInUse(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const testServer = createServer();
    testServer.once('error', (err: any) => {
      if (err.code === 'EADDRINUSE') {
        resolve(true);
      }
    });
    testServer.once('listening', () => {
      testServer.close();
      resolve(false);
    });
    testServer.listen(port, '0.0.0.0');
  });
}

async function startServer(): Promise<void> {
  try {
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
      await setupVite(app, server);
    } else {
      serveStatic(app);
    }

    const PORT = 5000;
    const isInUse = await isPortInUse(PORT);

    if (isInUse) {
      // Try alternative ports if 5000 is in use
      for (let port = 5001; port <= 5010; port++) {
        if (!await isPortInUse(port)) {
          server.listen(port, "0.0.0.0", () => {
            log(`✅ Server running on port ${port} (alternative port)`);
          });
          return;
        }
      }
      throw new Error("No available ports found between 5000-5010");
    }

    server.listen(PORT, "0.0.0.0", () => {
      log(`✅ Server running on port ${PORT}`);
    });

    // Handle server errors
    server.on('error', (error: any) => {
      if (error.code === 'EADDRINUSE') {
        log(`❌ Port ${PORT} is already in use. Please make sure no other service is using this port.`);
      } else {
        log("=== Server Error ===");
        log(`❌ Error: ${error.message}`);
      }
      process.exit(1);
    });

  } catch (error) {
    log(`❌ Server startup error: ${error}`);
    process.exit(1);
  }
}

// Graceful shutdown
async function cleanup() {
  if (pool) await pool.end();
  if (server) {
    await new Promise((resolve) => {
      server.close(() => resolve(true));
    });
  }
}

process.on('SIGTERM', async () => {
  await cleanup();
  process.exit(0);
});

process.on('SIGINT', async () => {
  await cleanup();
  process.exit(0);
});

startServer();