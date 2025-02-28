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
log(`SKIP_VITE: ${!!process.env.SKIP_VITE}`);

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

// Function to try binding to a port with retries
async function tryStartServer(port: number, maxRetries = 3, retryDelay = 2000): Promise<boolean> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      log(`Attempt ${attempt}/${maxRetries} to start server on port ${port}...`);

      await new Promise<void>((resolve, reject) => {
        server.listen(port, "0.0.0.0", () => {
          log("=== Server Started Successfully ===");
          log(`✅ Server is running on port ${port}`);
          log(`🌐 Access the application at http://0.0.0.0:${port}`);
          log(`📝 Environment: ${process.env.NODE_ENV}`);
          resolve();
        });

        server.once('error', (error: any) => {
          if (error.code === 'EADDRINUSE') {
            log(`❌ Port ${port} is in use (attempt ${attempt}/${maxRetries})`);
            server.close();
            reject(error);
          } else {
            reject(error);
          }
        });
      });

      return true; // Server started successfully
    } catch (error: any) {
      if (error.code === 'EADDRINUSE' && attempt < maxRetries) {
        log(`Waiting ${retryDelay}ms before retry...`);
        await new Promise(resolve => setTimeout(resolve, retryDelay));
        continue;
      }
      if (attempt === maxRetries) {
        if (port === 5000) {
          log(`❌ Failed to bind to port ${port}, will try port 5001`);
          return false;
        }
        log(`❌ Failed to start server after ${maxRetries} attempts on port ${port}`);
        throw error;
      }
    }
  }
  return false;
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

    // Setup based on environment flag
    const startTime = Date.now();
    if (!process.env.SKIP_VITE) {
      log("🔄 Setting up Vite...");
      await setupVite(app, server);
      const viteSetupTime = Date.now() - startTime;
      log(`✅ Vite setup completed in ${viteSetupTime}ms`);
    } else {
      log("⏩ Skipping Vite setup (SKIP_VITE=true)");
      serveStatic(app);
    }

    // Try port 5000 first, fall back to 5001 if needed
    log(`🔄 Attempting to bind to primary port 5000...`);
    const port5000Success = await tryStartServer(5000);

    if (!port5000Success) {
      log(`🔄 Attempting to bind to fallback port 5001...`);
      await tryStartServer(5001);
    }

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
    server.close(() => {
      log('Server closed');
      process.exit(0);
    });

    // Force close after 10s
    setTimeout(() => {
      log('Forcing server shutdown after timeout');
      process.exit(1);
    }, 10000);
  }
});

// Start server
startServer().catch(error => {
  log(`❌ Fatal error during server startup: ${error}`);
  process.exit(1);
});