import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { join } from "path";

const app = express();
log("Starting application initialization...");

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
    log("Starting server setup...");

    // Add early error handling for database connection
    process.on('unhandledRejection', (reason, promise) => {
      log(`Unhandled Rejection at: ${promise}, reason: ${reason}`);
    });

    process.on('uncaughtException', (error) => {
      log(`Uncaught Exception: ${error.message}`);
      log(error.stack || 'No stack trace available');
    });

    server = await registerRoutes(app);
    log("Routes registered successfully");

    // Error handling middleware
    app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";
      res.status(status).json({ message });
      log(`Error middleware caught: ${err.message}`);
    });

    if (app.get("env") === "development") {
      log("Setting up Vite for development");
      await setupVite(app, server);
    } else {
      log("Setting up static serving for production");
      serveStatic(app);
    }

    // Start server on port 5000
    server.listen(5000, "0.0.0.0", () => {
      log(`✅ Server started successfully on port 5000`);
      log(`🌐 Server is now accepting connections at http://0.0.0.0:5000`);
    });

    // Handle server errors
    server.on('error', (error: any) => {
      log(`Server error: ${error.message}`);
      if (error.code === 'EADDRINUSE') {
        log(`Port 5000 is already in use. Please free up port 5000 and try again.`);
      }
      process.exit(1);
    });

  } catch (error) {
    log(`Failed to start server: ${error}`);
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
  log(`Fatal error during server startup: ${error}`);
  process.exit(1);
});