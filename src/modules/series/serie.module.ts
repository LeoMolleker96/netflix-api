import type { S3Client } from "@aws-sdk/client-s3";
import type { PrismaClient } from "../../generated/prisma/client.js";
import { CreateSeries } from "./domain/use-cases/CreateSerie.js";
import { GetSeries } from "./domain/use-cases/GetSeries.js";
import { CreateEpisode } from "./domain/use-cases/CreateEpisode.js";
import { ConfirmEpisodeUpload } from "./domain/use-cases/ConfirmEpisodeUpload.js";
import { GetEpisodes } from "./domain/use-cases/GetEpisodes.js";
import { PrismaSerieRepository } from "./infrastructure/out/repositories/PrismaSerieRepository.js";
import { PrismaEpisodeRepository } from "./infrastructure/out/repositories/PrismaEpisodeRepository.js";
import { S3ImageStorage } from "./infrastructure/out/repositories/S3ImageStorage.js";
import { S3VideoStorage } from "./infrastructure/out/repositories/S3VideoStorage.js";
import { UuidGenerator } from "../../shared/infrastructure/ids/UuidGenerator.js";
import { createSeriesRoute } from "./infrastructure/in/routes/series.routes.js";
import { createEpisodesRoute } from "./infrastructure/in/routes/episodes.routes.js";
import { Router } from "express";

export function createSerieModule(
  prismaClient: PrismaClient,
  s3Client: S3Client,
): Router {
  const serieRepository = new PrismaSerieRepository(prismaClient);
  const episodeRepository = new PrismaEpisodeRepository(prismaClient);
  const idGenerator = new UuidGenerator();

  const imageStorage = new S3ImageStorage(
    s3Client,
    "images",
    "http://localhost:9000",
  );
  const videoStorage = new S3VideoStorage(
    s3Client,
    "videos",
    "http://localhost:9000",
  );

  const createSerie = new CreateSeries(
    imageStorage,
    idGenerator,
    serieRepository,
  );
  const getSeries = new GetSeries(serieRepository);
  const createEpisode = new CreateEpisode(
    serieRepository,
    episodeRepository,
    videoStorage,
    idGenerator,
  );
  const confirmEpisodeUpload = new ConfirmEpisodeUpload(
    episodeRepository,
    videoStorage,
  );
  const getEpisodes = new GetEpisodes(serieRepository, episodeRepository);

  const router = Router();
  router.use(createSeriesRoute(createSerie, getSeries));
  router.use(
    createEpisodesRoute(
      createEpisode,
      confirmEpisodeUpload,
      getEpisodes,
      videoStorage,
    ),
  );
  return router;
}
