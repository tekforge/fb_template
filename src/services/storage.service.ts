import {
  ref,
  uploadBytes,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  listAll,
  getMetadata,
  updateMetadata,
  type UploadTask,
  type StorageReference,
  type UploadMetadata,
} from 'firebase/storage';
import { storage } from './firebase';

export interface UploadProgress {
  bytesTransferred: number;
  totalBytes: number;
  progress: number;
}

export class StorageService {
  /**
   * Upload a file to storage
   */
  async uploadFile(
    path: string,
    file: File | Blob,
    metadata?: UploadMetadata
  ): Promise<string> {
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file, metadata);
    return getDownloadURL(snapshot.ref);
  }

  /**
   * Upload a file with progress tracking
   */
  uploadFileWithProgress(
    path: string,
    file: File | Blob,
    onProgress?: (progress: UploadProgress) => void,
    metadata?: UploadMetadata
  ): UploadTask {
    const storageRef = ref(storage, path);
    const uploadTask = uploadBytesResumable(storageRef, file, metadata);

    if (onProgress) {
      uploadTask.on('state_changed', (snapshot) => {
        const progress = {
          bytesTransferred: snapshot.bytesTransferred,
          totalBytes: snapshot.totalBytes,
          progress: (snapshot.bytesTransferred / snapshot.totalBytes) * 100,
        };
        onProgress(progress);
      });
    }

    return uploadTask;
  }

  /**
   * Get download URL for a file
   */
  async getFileURL(path: string): Promise<string> {
    const storageRef = ref(storage, path);
    return getDownloadURL(storageRef);
  }

  /**
   * Delete a file
   */
  async deleteFile(path: string): Promise<void> {
    const storageRef = ref(storage, path);
    await deleteObject(storageRef);
  }

  /**
   * List all files in a directory
   */
  async listFiles(path: string): Promise<StorageReference[]> {
    const storageRef = ref(storage, path);
    const result = await listAll(storageRef);
    return result.items;
  }

  /**
   * List all subdirectories in a directory
   */
  async listDirectories(path: string): Promise<StorageReference[]> {
    const storageRef = ref(storage, path);
    const result = await listAll(storageRef);
    return result.prefixes;
  }

  /**
   * Get file metadata
   */
  async getFileMetadata(path: string) {
    const storageRef = ref(storage, path);
    return getMetadata(storageRef);
  }

  /**
   * Update file metadata
   */
  async updateFileMetadata(path: string, metadata: UploadMetadata) {
    const storageRef = ref(storage, path);
    return updateMetadata(storageRef, metadata);
  }

  /**
   * Generate a storage path for user files
   */
  getUserFilePath(userId: string, filename: string): string {
    const timestamp = Date.now();
    const sanitizedFilename = filename.replace(/[^a-zA-Z0-9.-]/g, '_');
    return `users/${userId}/${timestamp}_${sanitizedFilename}`;
  }

  /**
   * Generate a storage path for public files
   */
  getPublicFilePath(filename: string): string {
    const timestamp = Date.now();
    const sanitizedFilename = filename.replace(/[^a-zA-Z0-9.-]/g, '_');
    return `public/${timestamp}_${sanitizedFilename}`;
  }
}

export default new StorageService();

