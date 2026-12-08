import { auth } from "../auth.js";

type SessionUser = typeof auth.$Infer.Session.user;

declare global {
  namespace Express {
    interface Request {
      user?: SessionUser;
    }
  }
}

export type ExerciseInput = {
  name: string;
  sets: number;
  reps: number;
  weight: number;
};
