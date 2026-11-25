export interface TokenHasher {
  hash(token: string): Promise<string>;
  compare(token: string, hashedToken: string): Promise<boolean>;
}
