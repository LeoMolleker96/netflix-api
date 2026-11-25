import type { RefreshToken } from "../../../domain/entities/RefreshToken.js";

export interface RefreshTokenRepository {
  save(data: RefreshToken): Promise<void>;
  // Deletes the token and returns it, or null if it didn't exist.
  // Find + delete in one step: if two requests use the same token at the same time, only one wins.
  deleteByTokenHash(tokenHash: string): Promise<RefreshToken | null>;
}
