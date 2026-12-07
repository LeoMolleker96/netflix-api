import type { EpisodeRepository } from "../../application/ports/repositories/EpisodeRepository.js";
import type { VideoStorage } from "../../application/ports/storage/VideoStorage.js";
import {
  EpisodeNotFoundError,
  VideoNotUploadedError,
} from "../errors/SeriesErrors.js";

export class ConfirmEpisodeUpload {
  constructor(
    private readonly episodeRepository: EpisodeRepository,
    private readonly videoStorage: VideoStorage,
  ) {}

  async execute(episodeId: string) {
    const episode = await this.episodeRepository.findById(episodeId);
    if (!episode) {
      throw new EpisodeNotFoundError("El episodio no existe");
    }

    // Already confirmed: nothing to do
    if (episode.status === "READY") {
      return episode;
    }

    const uploaded = await this.videoStorage.exists(episode.videoKey);
    if (!uploaded) {
      throw new VideoNotUploadedError("El video todavía no se subió");
    }

    episode.markReady();
    await this.episodeRepository.update(episode);
    return episode;
  }
}
