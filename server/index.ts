import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { join } from "path";

const app = express();

// Diagnostic logging for environment
log("=== Starting Server Diagnostics ===");
log(`NODE_ENV: ${process.env.NODE_ENV}`);
log(`DATABASE_URL exists: ${!!process.env.DATABASE_URL}`);
log(`SESSION_SECRET exists: ${!!process.env.SESSION_SECRET}`);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve uploaded files
app.use('/uploads', express.static(join(process.cwd(), 'uploads')));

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
      log("🔄 Setting up Vite for development...");
      await setupVite(app, server);
      log("✅ Vite setup completed");
    } else {
      log("🔄 Setting up static serving for production...");
      serveStatic(app);
      log("✅ Static serving setup completed");
    }

    log("🔄 Attempting to start server on port 5000...");

    // Kill any existing process on port 5000 (development only)
    if (process.env.NODE_ENV === 'development') {
      try {
        log("🔄 Checking for existing process on port 5000...");
        const testServer = express().listen(5000, "0.0.0.0", () => {
          testServer.close();
          log("✅ Port 5000 is available");
        });
      } catch (error) {
        log(`❌ Port check failed: ${error}`);
      }
    }

    // Start server on port 5000
    server.listen(5000, "0.0.0.0", () => {
      log("=== Server Started Successfully ===");
      log(`✅ Server is running on port 5000`);
      log(`🌐 Access the application at http://0.0.0.0:5000`);
      log(`📝 Environment: ${process.env.NODE_ENV}`);
    });

    // Handle server errors
    server.on('error', (error: any) => {
      log("=== Server Error ===");
      log(`❌ Error: ${error.message}`);
      if (error.code === 'EADDRINUSE') {
        log(`❌ Port 5000 is already in use`);
        log(`Please ensure no other process is using port 5000`);
        log(`Try running 'lsof -i :5000' to find the process`);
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