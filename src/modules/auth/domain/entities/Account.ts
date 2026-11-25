// Data a user entity need
export interface AccountProps {
  id: string;
  email: string;
  passwordHash: string;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class Account {
  // Private constructor, only way to create a user is through the static method create
  private constructor(private props: AccountProps) {}

  // Static method to create a user, it will validate the data and return a new user instance
  static create(data: {
    id: string;
    email: string;
    passwordHash: string;
  }): Account {
    return new Account({
      id: data.id,
      email: data.email,
      passwordHash: data.passwordHash,
      emailVerified: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  // Rebuilds an existing account (e.g. read from the database), without validating again
  static fromPersistence(props: AccountProps): Account {
    return new Account(props);
  }

  // Method to return a public representation of the user, without the password hash
  toPublic() {
    const { passwordHash, ...rest } = this.props;
    return rest;
  }

  // Getters for the user properties
  get id(): string {
    return this.props.id;
  }

  get email(): string {
    return this.props.email;
  }

  get passwordHash(): string {
    return this.props.passwordHash;
  }

  get emailVerified(): boolean {
    return this.props.emailVerified;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }
}
