export interface VideoStorage {
  // URL the front uses to upload the video directly to the storage
  createUploadUrl(key: string, contentType: string): Promise<string>;
  exists(key: string): Promise<boolean>;
  getPublicUrl(key: string): string;
}
