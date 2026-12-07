import type { Router } from "express";
import type { PrismaClient } from "../../generated/prisma/client.js";
import { RegisterAccount } from "./domain/use-cases/RegisterAccount.js";
import { ArgonHasher } from "./infrastructure/out/hasher/ArgonHasher.js";
import { JoseTokenService } from "./infrastructure/out/jwt/JoseTokenService.js";
import { Sha256TokenHasher } from "./infrastructure/out/jwt/Sha256TokenHasher.js";
import { PrismaAccountRepository } from "./infrastructure/out/repositories/PrismaAccountRepository.js";
import { PrimaRefreshTokenRepository } from "./infrastructure/out/repositories/PrismaRefreshTokenRepository.js";
import { createAuthRouter } from "./infrastructure/in/routes/auth.routes.js";
import { SignIn } from "./domain/use-cases/SignIn.js";
import { RefreshAccessToken } from "./domain/use-cases/RefreshAccessToken.js";
import { UuidGenerator } from "../../shared/infrastructure/ids/UuidGenerator.js";

// Composition root of the auth module: the only place that knows the concrete adapters
export function createAuthModule(
  prisma: PrismaClient,
  jwtSecret: string,
): Router {
  // Adapters (out)
  const accounts = new PrismaAccountRepository(prisma);
  const refreshTokens = new PrimaRefreshTokenRepository(prisma);
  const passwordHasher = new ArgonHasher();
  const ids = new UuidGenerator();
  const tokens = new JoseTokenService(jwtSecret);
  const tokenHasher = new Sha256TokenHasher();

  // Use cases
  const registerAccount = new RegisterAccount(
    accounts,
    passwordHasher,
    ids,
    tokens,
    refreshTokens,
    tokenHasher,
  );

  const signIn = new SignIn(
    accounts,
    passwordHasher,
    tokens,
    refreshTokens,
    tokenHasher,
    ids,
  );

  const refreshAccessToken = new RefreshAccessToken(
    tokens,
    refreshTokens,
    tokenHasher,
    ids,
  );

  // Adapters (in)
  return createAuthRouter(registerAccount, signIn, refreshAccessToken);
}
