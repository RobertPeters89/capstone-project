import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../auth.js";
import type { NextFunction, Request, Response } from "express";

export async function requireAuth(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(request.headers),
    });

    if (!session) {
      response.status(401).json({ error: "Not logged in" });
      return;
    }

    request.user = session.user;
    next();
  } catch (error) {
    next(error);
  }
}
