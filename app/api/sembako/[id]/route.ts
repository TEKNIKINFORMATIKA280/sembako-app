import { NextRequest, NextResponse } from 'next/server';
import { getSembakoById, updateSembako, deleteSembako } from '@/lib/db';
import { saveUploadedFile, deleteUploadedFile } from '@/lib/upload';

type Params = { params: Promise<{ id: string }> };

export async function GET(_: NextRequest, { params }: Params) {
  const { id } = await params;
  const item = getSembakoById(id);
  if (!item) return NextResponse.json({ error: 'Tidak ditemukan' }, { status: 404 });
  return NextResponse.json(item);
}

export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const existing = getSembakoById(id);
    if (!existing) return NextResponse.json({ error: 'Tidak ditemukan' }, { status: 404 });

    const formData = await request.formData();
    const nama = formData.get('nama') as string;
    const harga = Number(formData.get('harga'));
    const stok = Number(formData.get('stok'));
    const deskripsi = (formData.get('deskripsi') as string) ?? '';
    const file = formData.get('gambar') as File | null;

    let gambar = existing.gambar;
    if (file && file.size > 0) {
      if (file.size > 5 * 1024 * 1024) {
        return NextResponse.json({ error: 'Ukuran file maks 5MB' }, { status: 400 });
      }
      if (existing.gambar) deleteUploadedFile(existing.gambar);
      const buffer = Buffer.from(await file.arrayBuffer());
      gambar = saveUploadedFile(buffer, file.name);
    }

    const updated = updateSembako(id, { nama, harga, stok, deskripsi, gambar });
    return NextResponse.json(updated);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Gagal update data';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function DELETE(_: NextRequest, { params }: Params) {
  const { id } = await params;
  const existing = getSembakoById(id);
  if (!existing) return NextResponse.json({ error: 'Tidak ditemukan' }, { status: 404 });

  if (existing.gambar) deleteUploadedFile(existing.gambar);
  const deleted = deleteSembako(id);
  return NextResponse.json(deleted);
}
