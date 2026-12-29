import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import { env } from "./config/env.js";
import { healthRouter } from "./routes/health.route.js";

export function createApp(): express.Express {
  const app = express();

  app.use(cors({ origin: env.corsOrigin }));
  app.use(express.json());

  app.use("/api/health", healthRouter);

  app.use((req, res) => {
    res.status(404).json({
      error: "Not Found",
      message: `No route matches ${req.method} ${req.originalUrl}`,
    });
  });

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error("[queueless-api] Unhandled error:", err);
    res.status(500).json({
      error: "Internal Server Error",
      message: env.nodeEnv === "production" ? "An unexpected error occurred." : err.message,
    });
  });

  return app;
}
