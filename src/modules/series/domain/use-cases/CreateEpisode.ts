import type { IdGenerator } from "../../../../shared/application/ports/id/IdGenerator.js";
import type { EpisodeRepository } from "../../application/ports/repositories/EpisodeRepository.js";
import type { SerieRepository } from "../../application/ports/repositories/SerieRepository.js";
import type { VideoStorage } from "../../application/ports/storage/VideoStorage.js";
import { Episode } from "../entities/Episode.js";
import { SerieNotFoundError } from "../errors/SeriesErrors.js";

export interface CreateEpisodeInput {
  serieId: string;
  number: number;
  title: string;
  synopsis: string;
}

export class CreateEpisode {
  constructor(
    private readonly serieRepository: SerieRepository,
    private readonly episodeRepository: EpisodeRepository,
    private readonly videoStorage: VideoStorage,
    private readonly idGenerator: IdGenerator,
  ) {}

  async execute(input: CreateEpisodeInput) {
    const serieExists = await this.serieRepository.exists(input.serieId);
    if (!serieExists) {
      throw new SerieNotFoundError("La serie no existe");
    }

    const id = this.idGenerator.createId();
    const videoKey = `${input.serieId}/${id}.mp4`;

    const episode = Episode.create({
      id: id,
      serieId: input.serieId,
      number: input.number,
      title: input.title,
      synopsis: input.synopsis,
      videoKey: videoKey,
    });
    await this.episodeRepository.save(episode);

    const uploadUrl = await this.videoStorage.createUploadUrl(
      videoKey,
      "video/mp4",
    );
    return { episodeId: id, uploadUrl: uploadUrl };
  }
}
