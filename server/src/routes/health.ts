import { Router } from "express";
import mongoose from "mongoose";

export const healthRouter = Router();

healthRouter.get("/api/health", (_request, response) => {
  const dbConnected = mongoose.connection.readyState === 1;

  if (!dbConnected) {
    response.status(503).json({ ok: false, db: "disconnected" });
    return;
  }

  response.json({ ok: true, db: "connected" });
});
