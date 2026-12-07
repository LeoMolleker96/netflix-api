import "dotenv/config";
import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client.js";
import { createAuthModule } from "./modules/auth/auth.module.js";
import {
  EmailAlreadyInUseError,
  InvalidCredentialsError,
  InvalidRefreshTokenError,
} from "./modules/auth/domain/errors/AuthErrors.js";
import { S3Client } from "@aws-sdk/client-s3";
import { DomainError } from "./shared/domain/errors/DomainError.js";
import { createSerieModule } from "./modules/series/serie.module.js";
import {
  EpisodeNotFoundError,
  SerieNotFoundError,
} from "./modules/series/domain/errors/SeriesErrors.js";

// What comes from .env is string or undefined, that's why number conversion is used.
const PORT = Number(process.env.PORT) || 3000;

// Fail fast: without a secret, no token can be signed
const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
if (!JWT_ACCESS_SECRET) {
  throw new Error("Falta JWT_ACCESS_SECRET en el .env");
}

const app = express();

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prismaClient = new PrismaClient({ adapter });
const s3Client = new S3Client({
  endpoint: process.env.S3_ENDPOINT ?? "http://localhost:9000",
  region: process.env.S3_REGION ?? "us-east-1",
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID ?? "netflis",
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY ?? "netflis123",
  },
  forcePathStyle: true, // Required for MinIO
});

// Middleware, converts the body to a json
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// All routes start with /auth
app.use("/auth", createAuthModule(prismaClient, JWT_ACCESS_SECRET));

app.use("/serie", createSerieModule(prismaClient, s3Client));

// Global handler error, must go after all routes
// Translates domain errors to HTTP. Only this layer knows about status codes.
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof EmailAlreadyInUseError) {
    return res.status(409).json({ error: err.message });
  }

  if (
    err instanceof InvalidCredentialsError ||
    err instanceof InvalidRefreshTokenError
  ) {
    return res.status(401).json({ error: err.message });
  }

  if (err instanceof SerieNotFoundError || err instanceof EpisodeNotFoundError) {
    return res.status(404).json({ error: err.message });
  }

  // Domain error without a specific mapping yet
  if (err instanceof DomainError) {
    return res.status(400).json({ error: err.message });
  }

  // Unexpected error (bug, database down...): log it, but don't expose details
  console.error(err);
  res.status(500).json({ error: "Error inesperado" });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
