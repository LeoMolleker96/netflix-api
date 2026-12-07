import type { Episode } from "../../../domain/entities/Episode.js";

export interface EpisodeRepository {
  save(episode: Episode): Promise<void>;
  update(episode: Episode): Promise<void>;
  findById(id: string): Promise<Episode | null>;
  findReadyBySerieId(serieId: string): Promise<Episode[]>;
}
