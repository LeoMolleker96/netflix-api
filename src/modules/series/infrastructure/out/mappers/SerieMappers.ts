import type { Serie as PrismaSerie } from "../../../../../generated/prisma/client.js";
import { Serie } from "../../../domain/entities/Serie.js";

export class SerieMapper {
  // Base de datos → dominio (al leer)
  static toDomain(row: PrismaSerie): Serie {
    return Serie.fromPersistence({
      id: row.id,
      title: row.title,
      synopsis: row.synopsis,
      posterKey: row.posterKey,
      releaseYear: row.releaseYear,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    });
  }

  // Dominio → base de datos (al guardar)
  static toPersistence(serie: Serie) {
    return {
      id: serie.id,
      title: serie.title,
      synopsis: serie.synopsis,
      posterKey: serie.posterKey,
      releaseYear: serie.releaseYear,
      createdAt: serie.createdAt,
      updatedAt: serie.updatedAt,
    };
  }
}
