import type { PrismaClient } from "../../../../../generated/prisma/client.js";
import type { RefreshTokenRepository } from "../../../application/ports/repositories/RefreshTokenRepository.js";
import type { RefreshToken } from "../../../domain/entities/RefreshToken.js";
import { RefreshTokenMapper } from "../mappers/RefreshTokenMapper.js";

export class PrimaRefreshTokenRepository implements RefreshTokenRepository {
  constructor(private readonly prisma: PrismaClient) {}
  async save(data: RefreshToken): Promise<void> {
    const tokenData = RefreshTokenMapper.toPersistence(data);

    await this.prisma.refreshToken.create({
      data: tokenData,
    });
  }

  async deleteByTokenHash(tokenHash: string): Promise<RefreshToken | null> {
    const row = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
    });
    if (!row) {
      return null;
    }

    // deleteMany doesn't throw if the row is already gone: count tells us if THIS request deleted it.
    // If another request deleted it in between, count is 0 and we treat the token as already used.
    const { count } = await this.prisma.refreshToken.deleteMany({
      where: { id: row.id },
    });

    return count === 1 ? RefreshTokenMapper.toDomain(row) : null;
  }
}
