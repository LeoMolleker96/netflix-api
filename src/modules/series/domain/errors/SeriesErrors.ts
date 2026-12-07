import { DomainError } from "../../../../shared/domain/errors/DomainError.js";

export class ImageRequiredError extends DomainError {}

export class SerieNotFoundError extends DomainError {}

export class EpisodeNotFoundError extends DomainError {}

export class VideoNotUploadedError extends DomainError {}
