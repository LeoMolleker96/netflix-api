import { RefreshToken } from "../../../domain/entities/RefreshToken.js";
import type { RefreshToken as PrismaRefreshToken } from "../../../../../generated/prisma/client.js";

export class RefreshTokenMapper {
  // Base de datos → dominio (al leer)
  static toDomain(row: PrismaRefreshToken): RefreshToken {
    return RefreshToken.fromPersistence({
      id: row.id,
      accountId: row.accountId,
      tokenHash: row.tokenHash,
      expiresAt: row.expiresAt,
    });
  }

  // Dominio → base de datos (al guardar)
  static toPersistence(refreshToken: RefreshToken) {
    return {
      id: refreshToken.id,
      accountId: refreshToken.accountId,
      tokenHash: refreshToken.token,
      expiresAt: refreshToken.expiresAt,
    };
  }
}
