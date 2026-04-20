'use client';
import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import ImageUpload from '@/components/ImageUpload';
import Toast from '@/components/Toast';
import AuthGuard from '@/components/AuthGuard';

interface Sembako {
  id: string; nama: string; harga: number; stok: number;
  deskripsi?: string; gambar?: string;
}

function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [form, setForm] = useState({ nama: '', harga: '', stok: '', deskripsi: '' });
  const [original, setOriginal] = useState<Sembako | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch(`/api/sembako/${id}`)
      .then(r => r.json())
      .then((data: Sembako) => {
        setOriginal(data);
        setForm({ nama: data.nama, harga: String(data.harga), stok: String(data.stok), deskripsi: data.deskripsi ?? '' });
      })
      .catch(() => setToast({ msg: 'Data tidak ditemukan', type: 'error' }))
      .finally(() => setFetching(false));
  }, [id]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.nama.trim()) e.nama = 'Nama barang wajib diisi';
    if (!form.harga || Number(form.harga) <= 0) e.harga = 'Harga harus lebih dari 0';
    if (form.stok === '' || Number(form.stok) < 0) e.stok = 'Stok tidak boleh negatif';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('nama', form.nama.trim());
      fd.append('harga', form.harga);
      fd.append('stok', form.stok);
      fd.append('deskripsi', form.deskripsi.trim());
      if (file) fd.append('gambar', file);

      const res = await fetch(`/api/sembako/${id}`, { method: 'PUT', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal update');

      setToast({ msg: 'Berhasil diperbarui!', type: 'success' });
      setTimeout(() => router.push(`/detail/${id}`), 1200);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Terjadi kesalahan';
      setToast({ msg, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const field = (key: keyof typeof form) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm(f => ({ ...f, [key]: e.target.value }));
      if (errors[key]) setErrors(er => ({ ...er, [key]: '' }));
    },
  });

  if (fetching) return (
    <>
      <Navbar />
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <div style={{ width: 36, height: 36, border: '3px solid var(--brown-200)', borderTopColor: 'var(--brown-500)', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
      </div>
    </>
  );

  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 640, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div className="animate-fade-up">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--text-light)' }}>
            <Link href="/" style={{ color: 'var(--brown-500)', textDecoration: 'none' }}>Daftar</Link>
            <span>›</span>
            <Link href={`/detail/${id}`} style={{ color: 'var(--brown-500)', textDecoration: 'none' }}>{original?.nama}</Link>
            <span>›</span>
            <span>Edit</span>
          </div>

          <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--brown-700)', marginBottom: '0.4rem' }}>
            Edit Barang
          </h1>
          <p style={{ color: 'var(--text-light)', marginBottom: '2rem', fontSize: '0.9rem' }}>
            Perbarui informasi barang: <strong style={{ color: 'var(--brown-600)' }}>{original?.nama}</strong>
          </p>

          <div className="card" style={{ padding: '1.75rem' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label className="form-label">📸 Foto Barang</label>
                <ImageUpload currentImage={original?.gambar} onChange={setFile} preview={preview} setPreview={setPreview} />
              </div>

              <div>
                <label className="form-label">📦 Nama Barang <span style={{ color: 'var(--red-alert)' }}>*</span></label>
                <input className="form-input" placeholder="cth. Beras Premium 5kg" {...field('nama')} />
                {errors.nama && <div style={{ color: 'var(--red-alert)', fontSize: '0.8rem', marginTop: '0.3rem' }}>⚠️ {errors.nama}</div>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="form-label">💰 Harga (Rp) <span style={{ color: 'var(--red-alert)' }}>*</span></label>
                  <input className="form-input" type="number" min="0" {...field('harga')} />
                  {errors.harga && <div style={{ color: 'var(--red-alert)', fontSize: '0.8rem', marginTop: '0.3rem' }}>⚠️ {errors.harga}</div>}
                </div>
                <div>
                  <label className="form-label">📊 Stok <span style={{ color: 'var(--red-alert)' }}>*</span></label>
                  <input className="form-input" type="number" min="0" {...field('stok')} />
                  {errors.stok && <div style={{ color: 'var(--red-alert)', fontSize: '0.8rem', marginTop: '0.3rem' }}>⚠️ {errors.stok}</div>}
                </div>
              </div>

              <div>
                <label className="form-label">📝 Deskripsi <span style={{ fontWeight: 400, color: 'var(--text-light)' }}>(opsional)</span></label>
                <textarea className="form-input" rows={3} style={{ resize: 'vertical' }} value={form.deskripsi} onChange={e => setForm(f => ({ ...f, deskripsi: e.target.value }))} />
              </div>

              {form.harga && Number(form.harga) > 0 && (
                <div style={{ background: 'var(--brown-50)', borderRadius: 10, padding: '0.75rem 1rem', fontSize: '0.875rem', color: 'var(--brown-700)', border: '1px solid var(--brown-100)' }}>
                  💡 Harga: <strong>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Number(form.harga))}</strong>
                </div>
              )}

              <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '0.5rem' }}>
                <Link href={`/detail/${id}`} style={{ flex: 1, textDecoration: 'none' }}>
                  <span className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>← Batal</span>
                </Link>
                <button type="submit" className="btn-primary" disabled={loading} style={{ flex: 2, justifyContent: 'center' }}>
                  {loading ? <><div style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} /> Menyimpan...</> : '💾 Simpan Perubahan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </>
  );
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return <AuthGuard><EditPage params={params} /></AuthGuard>;
}
