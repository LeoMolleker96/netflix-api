import {
  HeadObjectCommand,
  PutObjectCommand,
  type S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import type { VideoStorage } from "../../../application/ports/storage/VideoStorage.js";

export class S3VideoStorage implements VideoStorage {
  constructor(
    private readonly s3Client: S3Client,
    private readonly bucket: string,
    private readonly publicUrl: string,
  ) {}

  async createUploadUrl(key: string, contentType: string): Promise<string> {
    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      ContentType: contentType,
    });
    // The URL is valid for 15 minutes
    return getSignedUrl(this.s3Client, command, { expiresIn: 900 });
  }

  async exists(key: string): Promise<boolean> {
    try {
      await this.s3Client.send(
        new HeadObjectCommand({ Bucket: this.bucket, Key: key }),
      );
      return true;
    } catch {
      return false;
    }
  }

  getPublicUrl(key: string): string {
    return `${this.publicUrl}/${this.bucket}/${key}`;
  }
}
