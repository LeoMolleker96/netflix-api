export interface SeriesProps {
  id: string;
  title: string;
  synopsis: string;
  releaseYear: number;
  posterKey: string;
  createdAt: Date;
  updatedAt: Date;
}

export class Serie {
  private constructor(private props: SeriesProps) {}

  static create(data: {
    id: string;
    title: string;
    synopsis: string;
    releaseYear: number;
    posterKey: string;
  }): Serie {
    return new Serie({
      id: data.id,
      title: data.title,
      synopsis: data.synopsis,
      releaseYear: data.releaseYear,
      posterKey: data.posterKey,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  static fromPersistence(props: SeriesProps): Serie {
    return new Serie(props);
  }

  get id(): string {
    return this.props.id;
  }

  get title(): string {
    return this.props.title;
  }

  get synopsis(): string {
    return this.props.synopsis;
  }

  get releaseYear(): number {
    return this.props.releaseYear;
  }

  get posterKey(): string {
    return this.props.posterKey;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }
}
