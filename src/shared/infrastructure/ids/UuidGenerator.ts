import { v7 as uuidv7 } from "uuid";
import type { IdGenerator } from "../../application/ports/id/IdGenerator.js";

export class UuidGenerator implements IdGenerator {
  createId(): string {
    return uuidv7();
  }
}
