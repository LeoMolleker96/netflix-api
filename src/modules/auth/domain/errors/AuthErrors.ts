// Base class: an expected business error (not a bug or an infrastructure failure).
// The domain says WHAT happened; the HTTP layer decides which status code it is.

import { DomainError } from "../../../../shared/domain/errors/DomainError.js";

export class EmailAlreadyInUseError extends DomainError {}

export class InvalidCredentialsError extends DomainError {}

export class InvalidRefreshTokenError extends DomainError {}
