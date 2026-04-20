import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';

export const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');

export function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

export function saveUploadedFile(buffer: Buffer, originalName: string): string {
  ensureUploadDir();
  const ext = path.extname(originalName).toLowerCase();
  const allowed = ['.jpg', '.jpeg', '.png', '.webp'];
  if (!allowed.includes(ext)) throw new Error('Tipe file tidak diizinkan');
  const filename = `${uuidv4()}${ext}`;
  fs.writeFileSync(path.join(UPLOAD_DIR, filename), buffer);
  return filename;
}

export function deleteUploadedFile(filename: string) {
  if (!filename) return;
  const filepath = path.join(UPLOAD_DIR, filename);
  if (fs.existsSync(filepath)) {
    fs.unlinkSync(filepath);
  }
}

export function getFileUrl(filename?: string): string {
  if (!filename) return '/placeholder.png';
  return `/uploads/${filename}`;
}
