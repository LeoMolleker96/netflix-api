import { Account } from "../../../domain/entities/Account.js";
import type { Account as PrismaAccount } from "../../../../../generated/prisma/client.js";

export class AccountMapper {
  // Base de datos → dominio (al leer)
  static toDomain(row: PrismaAccount): Account {
    return Account.fromPersistence({
      id: row.id,
      email: row.email,
      passwordHash: row.passwordHash,
      emailVerified: row.emailVerified,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    });
  }

  // Dominio → base de datos (al guardar)
  static toPersistence(account: Account) {
    return {
      id: account.id,
      email: account.email,
      passwordHash: account.passwordHash,
      emailVerified: account.emailVerified,
      createdAt: account.createdAt,
      updatedAt: account.updatedAt,
    };
  }
}
