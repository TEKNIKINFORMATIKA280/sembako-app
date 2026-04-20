import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'sembako.json');

export interface Sembako {
  id: string;
  nama: string;
  harga: number;
  stok: number;
  deskripsi?: string;
  gambar?: string;
  created_at: string;
  updated_at: string;
}

interface DB {
  sembako: Sembako[];
}

function ensureDB(): void {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const initial: DB = { sembako: [] };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2));
  }
}

function readDB(): DB {
  ensureDB();
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeDB(data: DB): void {
  ensureDB();
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export function getAllSembako(): Sembako[] {
  const db = readDB();
  return db.sembako.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export function getSembakoById(id: string): Sembako | null {
  const db = readDB();
  return db.sembako.find((s) => s.id === id) ?? null;
}

export function createSembako(data: Omit<Sembako, 'id' | 'created_at' | 'updated_at'>): Sembako {
  const db = readDB();
  const now = new Date().toISOString();
  const newItem: Sembako = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    ...data,
    created_at: now,
    updated_at: now,
  };
  db.sembako.push(newItem);
  writeDB(db);
  return newItem;
}

export function updateSembako(id: string, data: Partial<Omit<Sembako, 'id' | 'created_at'>>): Sembako | null {
  const db = readDB();
  const idx = db.sembako.findIndex((s) => s.id === id);
  if (idx === -1) return null;
  db.sembako[idx] = { ...db.sembako[idx], ...data, updated_at: new Date().toISOString() };
  writeDB(db);
  return db.sembako[idx];
}

export function deleteSembako(id: string): Sembako | null {
  const db = readDB();
  const idx = db.sembako.findIndex((s) => s.id === id);
  if (idx === -1) return null;
  const [deleted] = db.sembako.splice(idx, 1);
  writeDB(db);
  return deleted;
}

export function searchSembako(query: string): Sembako[] {
  const all = getAllSembako();
  const q = query.toLowerCase();
  return all.filter(
    (s) =>
      s.nama.toLowerCase().includes(q) ||
      (s.deskripsi?.toLowerCase().includes(q) ?? false)
  );
}
