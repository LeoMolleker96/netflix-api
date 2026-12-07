import type {
  PaginatedSeries,
  SerieRepository,
} from "../../application/ports/repositories/SerieRepository.js";

export interface GetSeriesInput {
  limit: number;
  offset: number;
}

export class GetSeries {
  constructor(private readonly serieRepository: SerieRepository) {}

  async execute(input: GetSeriesInput): Promise<PaginatedSeries> {
    return this.serieRepository.get({
      limit: input.limit,
      offset: input.offset,
    });
  }
}
