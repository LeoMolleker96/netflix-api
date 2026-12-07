import type { PrismaClient } from "../../../../../generated/prisma/client.js";
import type { EpisodeRepository } from "../../../application/ports/repositories/EpisodeRepository.js";
import type { Episode } from "../../../domain/entities/Episode.js";
import { EpisodeMapper } from "../mappers/EpisodeMapper.js";

export class PrismaEpisodeRepository implements EpisodeRepository {
  constructor(private readonly prismaClient: PrismaClient) {}

  async save(episode: Episode): Promise<void> {
    const data = EpisodeMapper.toPersistence(episode);
    await this.prismaClient.episode.create({ data: data });
  }

  async update(episode: Episode): Promise<void> {
    const data = EpisodeMapper.toPersistence(episode);
    await this.prismaClient.episode.update({
      where: { id: episode.id },
      data: data,
    });
  }

  async findById(id: string): Promise<Episode | null> {
    const row = await this.prismaClient.episode.findUnique({ where: { id } });
    return row ? EpisodeMapper.toDomain(row) : null;
  }

  async findReadyBySerieId(serieId: string): Promise<Episode[]> {
    const rows = await this.prismaClient.episode.findMany({
      where: { serieId, status: "READY" },
      orderBy: { number: "asc" },
    });
    return rows.map((row) => EpisodeMapper.toDomain(row));
  }
}
