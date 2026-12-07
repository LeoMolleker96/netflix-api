import type { PasswordHasher } from "../../application/ports/hasher/PasswordHasher.js";
import type { IdGenerator } from "../../../../shared/application/ports/id/IdGenerator.js";
import type { AccountRepository } from "../../application/ports/repositories/AccountRepository.js";
import type { TokenService } from "../../application/ports/jwt/TokenService.js";
import { Account } from "../entities/Account.js";
import type { RefreshTokenRepository } from "../../application/ports/repositories/RefreshTokenRepository.js";
import type { TokenHasher } from "../../application/ports/jwt/TokenHasher.js";
import { RefreshToken } from "../entities/RefreshToken.js";
import { EmailAlreadyInUseError } from "../errors/AuthErrors.js";

export interface RegisterAccountInput {
  email: string;
  password: string;
}

export interface RegisterAccountOutput {
  accessToken: string;
  refreshToken: string;
}

export class RegisterAccount {
  constructor(
    private readonly accounts: AccountRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly ids: IdGenerator,
    private readonly tokens: TokenService,
    private readonly refreshTokens: RefreshTokenRepository,
    private readonly tokenHasher: TokenHasher,
  ) {}

  async execute(input: RegisterAccountInput): Promise<RegisterAccountOutput> {
    // Email and password were already validated (and the email normalized) by the Zod schema
    const existing = await this.accounts.findByEmail(input.email);
    if (existing) {
      throw new EmailAlreadyInUseError("El email ya está registrado");
    }

    const account = Account.create({
      id: this.ids.createId(),
      email: input.email,
      passwordHash: await this.passwordHasher.hash(input.password),
    });

    await this.accounts.save(account);

    // Short-lived JWT for API calls
    const accessToken = await this.tokens.generateToken({ sub: account.id });
    const refreshToken = await this.tokens.generateToken(
      { sub: account.id, jti: this.ids.createId() },
      "30d",
    );

    const hashedRefreshToken = await this.tokenHasher.hash(refreshToken);

    const refreshTokenEntity = RefreshToken.create({
      id: this.ids.createId(),
      accountId: account.id,
      tokenHash: hashedRefreshToken,
    });
    await this.refreshTokens.save(refreshTokenEntity);

    return {
      accessToken,
      refreshToken,
    };
  }
}
