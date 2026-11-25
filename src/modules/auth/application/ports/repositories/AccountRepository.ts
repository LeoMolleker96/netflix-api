import type { Account } from "../../../domain/entities/Account.js";

export interface AccountRepository {
  save(account: Account): Promise<void>;
  findByEmail(email: string): Promise<Account | null>;
}
