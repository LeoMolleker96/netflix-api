import type { TokenService } from "../../../application/ports/jwt/TokenService.js";
import { SignJWT, jwtVerify, type JWTPayload } from "jose";

const ALGORITHM = "HS256";
const DEFAULT_EXPIRES_IN = "15m";

export class JoseTokenService implements TokenService {
  private readonly key: Uint8Array;

  constructor(private readonly secret: string) {
    this.key = new TextEncoder().encode(secret);
  }

  async generateToken(payload: object, expiresIn: string = DEFAULT_EXPIRES_IN): Promise<string> {
    return new SignJWT(payload as JWTPayload)
      .setProtectedHeader({ alg: ALGORITHM })
      .setIssuedAt()
      .setExpirationTime(expiresIn)
      .sign(this.key);
  }

  async verifyToken(token: string): Promise<object> {
    const { payload } = await jwtVerify(token, this.key, {
      algorithms: [ALGORITHM],
    });
    return payload;
  }
}
