import type { IdGenerator } from "../../../../shared/application/ports/id/IdGenerator.js";
import type { TokenHasher } from "../../application/ports/jwt/TokenHasher.js";
import type { TokenService } from "../../application/ports/jwt/TokenService.js";
import type { RefreshTokenRepository } from "../../application/ports/repositories/RefreshTokenRepository.js";
import { RefreshToken } from "../entities/RefreshToken.js";
import { InvalidRefreshTokenError } from "../errors/AuthErrors.js";

export interface RefreshAccessTokenInput {
  refreshToken: string;
}

export interface RefreshAccessTokenOutput {
  accessToken: string;
  refreshToken: string;
}

// Exchanges a valid refresh token for a new pair (rotation): each refresh token works only once
export class RefreshAccessToken {
  constructor(
    private readonly tokens: TokenService,
    private readonly refreshTokens: RefreshTokenRepository,
    private readonly tokenHasher: TokenHasher,
    private readonly ids: IdGenerator,
  ) {}

  async execute(
    input: RefreshAccessTokenInput,
  ): Promise<RefreshAccessTokenOutput> {
    // 1. Valid signature and not expired (jose throws if not)
    let payload: { sub?: unknown };
    try {
      payload = await this.tokens.verifyToken(input.refreshToken);
    } catch {
      throw new InvalidRefreshTokenError("Refresh token inválido");
    }

    // 2. It must exist in the database. Deleting it here consumes it: it can't be used again
    const tokenHash = await this.tokenHasher.hash(input.refreshToken);
    const stored = await this.refreshTokens.deleteByTokenHash(tokenHash);
    if (!stored) {
      throw new InvalidRefreshTokenError("Refresh token inválido");
    }

    // 3. Extra checks: expiration saved in the database and that it belongs to the same account
    if (stored.expiresAt <= new Date() || payload.sub !== stored.accountId) {
      throw new InvalidRefreshTokenError("Refresh token inválido");
    }

    // 4. New pair. jti (random id) makes each refresh token unique even if two are created in the same second
    const accessToken = await this.tokens.generateToken({
      sub: stored.accountId,
    });
    const refreshToken = await this.tokens.generateToken(
      { sub: stored.accountId, jti: this.ids.createId() },
      "30d",
    );

    await this.refreshTokens.save(
      RefreshToken.create({
        id: this.ids.createId(),
        accountId: stored.accountId,
        tokenHash: await this.tokenHasher.hash(refreshToken),
      }),
    );

    return { accessToken, refreshToken };
  }
}
