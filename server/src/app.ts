import express from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth.js";
import { healthRouter } from "./routes/health.js";
import { requireAuth } from "./middleware/requireAuth.js";
import { weekplanRouter } from "./routes/weekplan.js";
import type { NextFunction, Request, Response } from "express";
import { workoutRouter } from "./routes/workouts.js";

export const app = express();

app.disable("x-powered-by");
app.all("/api/auth/*splat", toNodeHandler(auth));
app.use(express.json());
app.use(healthRouter);
app.use("/api", requireAuth);
app.use(weekplanRouter);
app.use(workoutRouter);
app.use(
  (
    error: Error,
    _request: Request,
    response: Response,
    _next: NextFunction,
  ) => {
    console.error(error);
    response.status(500).json({ error: "Server error" });
  },
);

export default app;