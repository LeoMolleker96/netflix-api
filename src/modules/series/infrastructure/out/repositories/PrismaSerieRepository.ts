import type { PrismaClient } from "../../../../../generated/prisma/client.js";
import type {
  PaginatedSeries,
  SerieRepository,
} from "../../../application/ports/repositories/SerieRepository.js";
import type { Serie } from "../../../domain/entities/Serie.js";
import { SerieMapper } from "../mappers/SerieMappers.js";

export class PrismaSerieRepository implements SerieRepository {
  constructor(private readonly prismaClient: PrismaClient) {}

  async save(serie: Serie): Promise<void> {
    const data = SerieMapper.toPersistence(serie);
    await this.prismaClient.serie.create({ data: data });
  }

  async get({
    limit,
    offset,
  }: {
    limit: number;
    offset: number;
  }): Promise<PaginatedSeries> {
    const [data, total] = await this.prismaClient.$transaction([
      this.prismaClient.serie.findMany({
        skip: offset,
        take: limit,
        orderBy: { id: "asc" },
      }),
      this.prismaClient.serie.count(),
    ]);

    return {
      items: data.map((serie) => SerieMapper.toDomain(serie)),
      total,
    };
  }

  async exists(id: string): Promise<boolean> {
    const count = await this.prismaClient.serie.count({ where: { id } });
    return count > 0;
  }
}
