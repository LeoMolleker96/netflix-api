import type { PrismaClient } from "../../../../../generated/prisma/client.js";
import type { AccountRepository } from "../../../application/ports/repositories/AccountRepository.js";
import type { Account } from "../../../domain/entities/Account.js";
import { AccountMapper } from "../mappers/AccountMapper.js";

export class PrismaAccountRepository implements AccountRepository {
  constructor(private readonly prisma: PrismaClient) {}
  async save(account: Account): Promise<void> {
    const data = AccountMapper.toPersistence(account);

    // Create or update the account in the database using Prisma's upsert method
    await this.prisma.account.create({
      data: data,
    });
  }

  async findByEmail(email: string): Promise<Account | null> {
    const row = await this.prisma.account.findUnique({ where: { email } });
    return row ? AccountMapper.toDomain(row) : null;
  }
}
