import type { EpisodeRepository } from "../../application/ports/repositories/EpisodeRepository.js";
import type { SerieRepository } from "../../application/ports/repositories/SerieRepository.js";
import { SerieNotFoundError } from "../errors/SeriesErrors.js";

export class GetEpisodes {
  constructor(
    private readonly serieRepository: SerieRepository,
    private readonly episodeRepository: EpisodeRepository,
  ) {}

  async execute(serieId: string) {
    const serieExists = await this.serieRepository.exists(serieId);
    if (!serieExists) {
      throw new SerieNotFoundError("La serie no existe");
    }

    // Only episodes whose video was already uploaded
    return this.episodeRepository.findReadyBySerieId(serieId);
  }
}
