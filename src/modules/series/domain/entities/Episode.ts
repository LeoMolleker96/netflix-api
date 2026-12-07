export type EpisodeStatus = "PENDING" | "READY";

export interface EpisodeProps {
  id: string;
  serieId: string;
  number: number;
  title: string;
  synopsis: string;
  videoKey: string;
  status: EpisodeStatus;
  createdAt: Date;
  updatedAt: Date;
}

export class Episode {
  private constructor(private props: EpisodeProps) {}

  // A new episode starts as PENDING until the video is uploaded
  static create(data: {
    id: string;
    serieId: string;
    number: number;
    title: string;
    synopsis: string;
    videoKey: string;
  }): Episode {
    return new Episode({
      id: data.id,
      serieId: data.serieId,
      number: data.number,
      title: data.title,
      synopsis: data.synopsis,
      videoKey: data.videoKey,
      status: "PENDING",
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  static fromPersistence(props: EpisodeProps): Episode {
    return new Episode(props);
  }

  markReady(): void {
    this.props.status = "READY";
    this.props.updatedAt = new Date();
  }

  get id(): string {
    return this.props.id;
  }

  get serieId(): string {
    return this.props.serieId;
  }

  get number(): number {
    return this.props.number;
  }

  get title(): string {
    return this.props.title;
  }

  get synopsis(): string {
    return this.props.synopsis;
  }

  get videoKey(): string {
    return this.props.videoKey;
  }

  get status(): EpisodeStatus {
    return this.props.status;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }
}
