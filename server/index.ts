import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { join } from "path";
import { existsSync } from "fs";

const app = express();

// Diagnostic logging for environment and directories
log("=== Starting Server Diagnostics ===");
log(`NODE_ENV: ${process.env.NODE_ENV}`);
log(`DATABASE_URL exists: ${!!process.env.DATABASE_URL}`);
log(`SESSION_SECRET exists: ${!!process.env.SESSION_SECRET}`);

// Check build directories
const distPublicPath = join(process.cwd(), 'dist', 'public');
const serverPublicPath = join(process.cwd(), 'server', 'public');
log(`dist/public exists: ${existsSync(distPublicPath)}`);
log(`server/public exists: ${existsSync(serverPublicPath)}`);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve uploaded files
const uploadsPath = join(process.cwd(), 'uploads');
log(`Uploads directory exists: ${existsSync(uploadsPath)}`);
app.use('/uploads', express.static(uploadsPath));

// Logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      log(logLine);
    }
  });

  next();
});

let server: any = null;

// Function to try binding to a port
async function tryPort(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const testServer = express()
      .listen(port, "0.0.0.0", () => {
        testServer.close(() => resolve(true));
      })
      .on('error', () => resolve(false));
  });
}

// Function to find first available port
async function findAvailablePort(preferredPort: number): Promise<number> {
  // First try the preferred port
  if (await tryPort(preferredPort)) {
    return preferredPort;
  }

  // If preferred port is not available, try ports from 3000 to 9000
  for (let port = 3000; port <= 9000; port++) {
    if (port === preferredPort) continue; // Skip preferred port as we already tried it
    if (await tryPort(port)) {
      return port;
    }
  }
  throw new Error(`No available ports found between 3000 and 9000`);
}

async function startServer(): Promise<void> {
  try {
    log("=== Starting Server Setup ===");

    // Add early error handling for database connection
    process.on('unhandledRejection', (reason, promise) => {
      log(`❌ Unhandled Rejection at: ${promise}, reason: ${reason}`);
    });

    process.on('uncaughtException', (error) => {
      log(`❌ Uncaught Exception: ${error.message}`);
      log(error.stack || 'No stack trace available');
    });

    log("🔄 Registering routes...");
    server = await registerRoutes(app);
    log("✅ Routes registered successfully");

    // Error handling middleware
    app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";
      res.status(status).json({ message });
      log(`❌ Error middleware caught: ${err.message}`);
    });

    // Setup environment-specific middleware
    if (app.get("env") === "development") {
      log("🔄 Setting up static serving for development debugging...");
      serveStatic(app);
      log("✅ Static serving setup completed");
    } else {
      log("🔄 Setting up static serving for production...");
      serveStatic(app);
      log("✅ Static serving setup completed");
    }

    const PORT = 5001;
    log(`🔄 Attempting to bind to port ${PORT}...`);

    server.listen(PORT, "0.0.0.0", () => {
      log("=== Server Started Successfully ===");
      log(`✅ Server is running on port ${PORT}`);
      log(`🌐 Access the application at http://0.0.0.0:${PORT}`);
      log(`📝 Environment: ${process.env.NODE_ENV}`);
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
    log("=== Fatal Server Error ===");
    log(`❌ Failed to start server: ${error}`);
    if (error instanceof Error) {
      log(error.stack || 'No stack trace available');
    }
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGTERM', async () => {
  log('SIGTERM received, shutting down gracefully...');
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  process.exit(0);
});

// Start server
startServer().catch(error => {
  log(`❌ Fatal error during server startup: ${error}`);
  process.exit(1);
});