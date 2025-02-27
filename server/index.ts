import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { join } from "path";
import { createServer } from "http";

const app = express();
log("Starting application initialization...");

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve uploaded files
app.use('/uploads', express.static(join(process.cwd(), 'uploads')));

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

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

let server: any = null;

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

    // Cleanup any existing connections before starting
    if (server && server.listening) {
      await new Promise((resolve) => server.close(resolve));
    }

    const PORT = 5000;
    server.listen({
      port: PORT,
      host: "0.0.0.0",
    }, () => {
      log(`Server started successfully on port ${PORT}`);
    });

    // Handle server errors
    server.on('error', (error: any) => {
      if (error.code === 'EADDRINUSE') {
        log(`Port ${PORT} is in use, attempting cleanup...`);

        // Try to recover port and retry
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

// Start server on fixed port 5000
startServer();