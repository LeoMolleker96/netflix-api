import type { PasswordHasher } from "../../../application/ports/hasher/PasswordHasher.js";
import argon2 from "argon2";

export class ArgonHasher implements PasswordHasher {
  async hash(password: string): Promise<string> {
    return argon2.hash(password, { type: argon2.argon2id });
  }

  async compare(password: string, hash: string): Promise<boolean> {
    return argon2.verify(hash, password);
  }
}
