export interface TokenService {
  generateToken(payload: object, expiresIn?: string): Promise<string>;
  verifyToken(token: string): Promise<object>;
}
