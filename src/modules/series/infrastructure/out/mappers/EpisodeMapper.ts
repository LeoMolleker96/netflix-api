import type { Episode as PrismaEpisode } from "../../../../../generated/prisma/client.js";
import { Episode } from "../../../domain/entities/Episode.js";

export class EpisodeMapper {
  // Base de datos → dominio (al leer)
  static toDomain(row: PrismaEpisode): Episode {
    return Episode.fromPersistence({
      id: row.id,
      serieId: row.serieId,
      number: row.number,
      title: row.title,
      synopsis: row.synopsis,
      videoKey: row.videoKey,
      status: row.status,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    });
  }

  // Dominio → base de datos (al guardar)
  static toPersistence(episode: Episode) {
    return {
      id: episode.id,
      serieId: episode.serieId,
      number: episode.number,
      title: episode.title,
      synopsis: episode.synopsis,
      videoKey: episode.videoKey,
      status: episode.status,
      createdAt: episode.createdAt,
      updatedAt: episode.updatedAt,
    };
  }
}
