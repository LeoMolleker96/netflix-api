import { Router } from "express";
import z from "zod";
import type { CreateEpisode } from "../../../domain/use-cases/CreateEpisode.js";
import type { ConfirmEpisodeUpload } from "../../../domain/use-cases/ConfirmEpisodeUpload.js";
import type { GetEpisodes } from "../../../domain/use-cases/GetEpisodes.js";
import type { Episode } from "../../../domain/entities/Episode.js";
import type { VideoStorage } from "../../../application/ports/storage/VideoStorage.js";
import { episodeSchema, idParamSchema } from "../schemas/episode.schema.js";

export function createEpisodesRoute(
  createEpisode: CreateEpisode,
  confirmEpisodeUpload: ConfirmEpisodeUpload,
  getEpisodes: GetEpisodes,
  videoStorage: VideoStorage,
): Router {
  const episodesRouter = Router();

  // What the API returns for an episode, with the public video URL
  const toResponse = (episode: Episode) => ({
    id: episode.id,
    serieId: episode.serieId,
    number: episode.number,
    title: episode.title,
    synopsis: episode.synopsis,
    videoUrl: videoStorage.getPublicUrl(episode.videoKey),
  });

  // 1. Creates the episode (PENDING) and returns the URL to upload the video
  episodesRouter.post("/:serieId/episodes", async (req, res) => {
    const serieId = idParamSchema.safeParse(req.params.serieId);
    const parsed = episodeSchema.safeParse(req.body);

    if (!serieId.success || !parsed.success) {
      return res.status(400).json({
        error: "Datos inválidos",
        details: parsed.success
          ? { serieId: ["El id es invalido"] }
          : z.flattenError(parsed.error).fieldErrors,
      });
    }

    const result = await createEpisode.execute({
      serieId: serieId.data,
      ...parsed.data,
    });
    return res.status(201).json(result);
  });

  // 2. After uploading the video, the front confirms it
  episodesRouter.post("/episodes/:episodeId/confirm", async (req, res) => {
    const episodeId = idParamSchema.safeParse(req.params.episodeId);
    if (!episodeId.success) {
      return res.status(400).json({ error: "El id es invalido" });
    }

    const episode = await confirmEpisodeUpload.execute(episodeId.data);
    return res.status(200).json({ episode: toResponse(episode) });
  });

  // 3. All the ready episodes of a serie
  episodesRouter.get("/:serieId/episodes", async (req, res) => {
    const serieId = idParamSchema.safeParse(req.params.serieId);
    if (!serieId.success) {
      return res.status(400).json({ error: "El id es invalido" });
    }

    const episodes = await getEpisodes.execute(serieId.data);
    return res.status(200).json({ episodes: episodes.map(toResponse) });
  });

  return episodesRouter;
}
