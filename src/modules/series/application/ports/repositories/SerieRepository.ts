import type { Serie } from "../../../domain/entities/Serie.js";

export interface PaginatedSeries {
  items: Serie[];
  total: number;
}

export interface SerieRepository {
  save(serie: Serie): Promise<void>;
  get(params: { limit: number; offset: number }): Promise<PaginatedSeries>;
  exists(id: string): Promise<boolean>;
}
