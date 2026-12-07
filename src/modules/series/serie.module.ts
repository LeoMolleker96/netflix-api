import type { S3Client } from "@aws-sdk/client-s3";
import type { PrismaClient } from "../../generated/prisma/client.js";
import { CreateSeries } from "./domain/use-cases/CreateSerie.js";
import { PrismaSerieRepository } from "./infrastructure/out/repositories/PrismaSerieRepository.js";
import { S3ImageStorage } from "./infrastructure/out/repositories/S3ImageStorage.js";
import { UuidGenerator } from "../../shared/infrastructure/ids/UuidGenerator.js";
import { createSeriesRoute } from "./infrastructure/in/routes/series.routes.js";
import type { Router } from "express";

export function createSerieModule(
  prismaClient: PrismaClient,
  s3Client: S3Client,
): Router {
  const serieRepository = new PrismaSerieRepository(prismaClient);
  const imageStorage = new S3ImageStorage(
    s3Client,
    "images",
    "http://localhost:9000",
  );
  const createSerie = new CreateSeries(
    imageStorage,
    new UuidGenerator(),
    serieRepository,
  );

  return createSeriesRoute(createSerie);
}
