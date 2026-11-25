import { Router } from "express";
import { z } from "zod";
import type { RegisterAccount } from "../../../domain/use-cases/RegisterAccount.js";
import { signUpSchema } from "../schemas/signUp.schema.js";
import { signInSchema } from "../schemas/signIn.schema.js";
import type { SignIn } from "../../../domain/use-cases/SignIn.js";
import type { RefreshAccessToken } from "../../../domain/use-cases/RefreshAccessToken.js";
import { refreshSchema } from "../schemas/refresh.schema.js";

// The router receives the use case already built (it doesn't know about Prisma, argon2 or jose)
export function createAuthRouter(
  registerAccount: RegisterAccount,
  signIn: SignIn,
  refreshAccessToken: RefreshAccessToken,
): Router {
  const authRouter = Router();

  authRouter.post("/sign-up", async (req, res) => {
    // safeParse doesn't throw: it returns { success, data } or { success, error }
    const parsed = signUpSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: "Datos inválidos",
        details: z.flattenError(parsed.error).fieldErrors,
      });
    }

    // From here on, parsed.data is typed: { email: string; password: string }
    // Express 5 forwards errors thrown here to the global error handler
    const result = await registerAccount.execute(parsed.data);

    res.status(201).json(result);
  });

  authRouter.post("/sign-in", async (req, res) => {
    const parsed = signInSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: "Datos inválidos",
        details: z.flattenError(parsed.error).fieldErrors,
      });
    }

    const result = await signIn.execute(parsed.data);

    res.status(200).json(result);
  });

  // Exchanges a refresh token for a new pair (the old refresh token stops working)
  authRouter.post("/refresh", async (req, res) => {
    const parsed = refreshSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: "Datos inválidos",
        details: z.flattenError(parsed.error).fieldErrors,
      });
    }

    const result = await refreshAccessToken.execute(parsed.data);

    res.status(200).json(result);
  });

  return authRouter;
}
