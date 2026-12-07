import type { TokenHasher } from "../../../application/ports/jwt/TokenHasher.js";
import { createHash, timingSafeEqual } from "node:crypto";

// Tokens are long and random, so a fast hash is enough (unlike passwords, which use argon2).
// The same token always gives the same hash, so it can be searched directly in the database.
export class Sha256TokenHasher implements TokenHasher {
  async hash(token: string): Promise<string> {
    return createHash("sha256").update(token).digest("hex");
  }

  async compare(token: string, hashedToken: string): Promise<boolean> {
    const tokenHash = Buffer.from(await this.hash(token), "hex");
    const stored = Buffer.from(hashedToken, "hex");

    // timingSafeEqual throws if lengths differ
    if (tokenHash.length !== stored.length) {
      return false;
    }

    // Constant-time comparison, avoids timing attacks
    return timingSafeEqual(tokenHash, stored);
  }
}
