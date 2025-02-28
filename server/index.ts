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

// Function to check if port is in use
async function isPortInUse(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const testServer = express()
      .listen(port, () => {
        testServer.close(() => resolve(false));
      })
      .on('error', () => resolve(true));
  });
}

async function startServer(retryCount = 0): Promise<void> {
  try {
    log(`Starting server setup on port 5000...`);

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

    const PORT = 5000; // Always serve on port 5000 for Replit

    // Check if port is in use
    const portInUse = await isPortInUse(PORT);
    if (portInUse) {
      log(`Port ${PORT} is in use, attempting cleanup...`);
      if (retryCount < 3) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        return startServer(retryCount + 1);
      } else {
        log(`Failed to start server after ${retryCount} retries`);
        process.exit(1);
      }
    }

    // Start server
    server.listen({
      port: PORT,
      host: "0.0.0.0",
    }, () => {
      log(`✅ Server started successfully on port ${PORT}`);
      log(`🌐 Server is now accepting connections at http://0.0.0.0:${PORT}`);
    });

    // Handle server errors
    server.on('error', (error: any) => {
      if (error.code === 'EADDRINUSE') {
        log(`Port ${PORT} is in use, attempting retry...`);
        if (retryCount < 3) {
          setTimeout(() => {
            startServer(retryCount + 1);
          }, 1000);
        } else {
          log(`Failed to start server after ${retryCount} retries`);
          process.exit(1);
        }
      } else {
        log(`Server error: ${error.message}`);
        process.exit(1);
      }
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