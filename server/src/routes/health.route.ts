import { Router } from "express";
import { env } from "../config/env.js";

export interface HealthResponse {
  status: "ok";
  service: string;
  environment: string;
  uptimeSeconds: number;
  timestamp: string;
}

export const healthRouter = Router();

healthRouter.get("/", (_req, res) => {
  const payload: HealthResponse = {
    status: "ok",
    service: "queueless-api",
    environment: env.nodeEnv,
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  };

  res.status(200).json(payload);
});
