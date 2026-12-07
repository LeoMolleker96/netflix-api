import type { PasswordHasher } from "../../application/ports/hasher/PasswordHasher.js";
import type { IdGenerator } from "../../../../shared/application/ports/id/IdGenerator.js";
import type { TokenHasher } from "../../application/ports/jwt/TokenHasher.js";
import type { TokenService } from "../../application/ports/jwt/TokenService.js";
import type { AccountRepository } from "../../application/ports/repositories/AccountRepository.js";
import type { RefreshTokenRepository } from "../../application/ports/repositories/RefreshTokenRepository.js";
import { RefreshToken } from "../entities/RefreshToken.js";
import { InvalidCredentialsError } from "../errors/AuthErrors.js";

export interface SignInInput {
  email: string;
  password: string;
}

export interface SignInOutput {
  accessToken: string;
  refreshToken: string;
}

export class SignIn {
  constructor(
    private readonly accounts: AccountRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly tokens: TokenService,
    private readonly refreshTokens: RefreshTokenRepository,
    private readonly tokenHasher: TokenHasher,
    private readonly idGenerator: IdGenerator,
  ) {}

  async execute(data: SignInInput): Promise<SignInOutput> {
    const account = await this.accounts.findByEmail(data.email);
    if (!account) {
      throw new InvalidCredentialsError("Email o contraseña incorrectos");
    }

    const isPasswordValid = await this.passwordHasher.compare(
      data.password,
      account.passwordHash,
    );
    if (!isPasswordValid) {
      throw new InvalidCredentialsError("Email o contraseña incorrectos");
    }

    const accessToken = await this.tokens.generateToken({ sub: account.id });
    const refreshToken = await this.tokens.generateToken(
      { sub: account.id, jti: this.idGenerator.createId() },
      "30d",
    );

    const hashedRefreshToken = await this.tokenHasher.hash(refreshToken);

    await this.refreshTokens.save(
      RefreshToken.create({
        id: this.idGenerator.createId(),
        accountId: account.id,
        tokenHash: hashedRefreshToken,
      }),
    );

    return { accessToken, refreshToken };
  }
}
