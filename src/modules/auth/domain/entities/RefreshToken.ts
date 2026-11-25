export interface RefreshTokenProps {
  id: string;
  accountId: string;
  tokenHash: string;
  expiresAt: Date;
}

export class RefreshToken {
  private constructor(private props: RefreshTokenProps) {}

  static create(data: {
    id: string;
    accountId: string;
    tokenHash: string;
  }): RefreshToken {
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);
    return new RefreshToken({ ...data, expiresAt });
  }

  static fromPersistence(props: RefreshTokenProps): RefreshToken {
    return new RefreshToken(props);
  }

  get id(): string {
    return this.props.id;
  }

  get accountId(): string {
    return this.props.accountId;
  }

  get token(): string {
    return this.props.tokenHash;
  }

  get expiresAt(): Date {
    return this.props.expiresAt;
  }
}
