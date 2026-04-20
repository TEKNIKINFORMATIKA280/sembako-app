import { NextRequest, NextResponse } from 'next/server';
import { getAllSembako, createSembako, searchSembako } from '@/lib/db';
import { saveUploadedFile } from '@/lib/upload';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') ?? '';
    const page = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '8');

    const all = query ? searchSembako(query) : getAllSembako();
    const total = all.length;
    const data = all.slice((page - 1) * limit, page * limit);

    return NextResponse.json({ data, total, page, limit });
  } catch {
    return NextResponse.json({ error: 'Gagal mengambil data' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const nama = formData.get('nama') as string;
    const harga = Number(formData.get('harga'));
    const stok = Number(formData.get('stok'));
    const deskripsi = (formData.get('deskripsi') as string) ?? '';
    const file = formData.get('gambar') as File | null;

    if (!nama || !harga || stok === undefined) {
      return NextResponse.json({ error: 'Nama, harga, dan stok wajib diisi' }, { status: 400 });
    }

    let gambar: string | undefined;
    if (file && file.size > 0) {
      if (file.size > 5 * 1024 * 1024) {
        return NextResponse.json({ error: 'Ukuran file maks 5MB' }, { status: 400 });
      }
      const buffer = Buffer.from(await file.arrayBuffer());
      gambar = saveUploadedFile(buffer, file.name);
    }

    const item = createSembako({ nama, harga, stok, deskripsi, gambar });
    return NextResponse.json(item, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Gagal menyimpan data';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
