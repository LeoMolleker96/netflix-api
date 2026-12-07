import type { IdGenerator } from "../../../../shared/application/ports/id/IdGenerator.js";
import { Serie } from "../entities/Serie.js";
import type { ImageStorage } from "../../application/ports/storage/ImageStorage.js";
import { DomainError } from "../../../../shared/domain/errors/DomainError.js";
import type { SerieRepository } from "../../application/ports/repositories/SerieRepository.js";

export interface CreateSerieInput {
  title: string;
  synopsis: string;
  releaseYear: number;
}

export class CreateSeries {
  constructor(
    private readonly imageStorage: ImageStorage,
    private readonly idGenerator: IdGenerator,
    private readonly serieRepository: SerieRepository,
  ) {}

  async execute(data: CreateSerieInput, buffer?: Buffer, type?: string) {
    if (!buffer || !type) {
      throw new DomainError("Hubo un problema al crear la imagen");
    }
    const extension = type.split("/");
    const id = this.idGenerator.createId();
    const key = `serie/${id}.${extension[1]}`;
    const serie = Serie.create({
      id: id,
      title: data.title,
      synopsis: data.synopsis,
      releaseYear: data.releaseYear,
      posterKey: key,
    });
    await this.imageStorage.upload(key, buffer, type);
    await this.serieRepository.save(serie);
  }
}
