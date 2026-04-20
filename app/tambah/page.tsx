'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import ImageUpload from '@/components/ImageUpload';
import Toast from '@/components/Toast';
import AuthGuard from '@/components/AuthGuard';

function TambahPage() {
  const router = useRouter();
  const [form, setForm] = useState({ nama: '', harga: '', stok: '', deskripsi: '' });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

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

      const res = await fetch('/api/sembako', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan');

      setToast({ msg: `"${form.nama}" berhasil ditambahkan!`, type: 'success' });
      setTimeout(() => router.push('/'), 1200);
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

  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 640, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div className="animate-fade-up">
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--text-light)' }}>
            <Link href="/" style={{ color: 'var(--brown-500)', textDecoration: 'none' }}>Daftar</Link>
            <span>›</span>
            <span>Tambah Barang</span>
          </div>

          <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--brown-700)', marginBottom: '0.4rem' }}>
            Tambah Barang
          </h1>
          <p style={{ color: 'var(--text-light)', marginBottom: '2rem', fontSize: '0.9rem' }}>
            Isi detail barang sembako yang ingin ditambahkan
          </p>

          <div className="card" style={{ padding: '1.75rem' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

              {/* Gambar */}
              <div>
                <label className="form-label">📸 Foto Barang <span style={{ fontWeight: 400, color: 'var(--text-light)' }}>(opsional)</span></label>
                <ImageUpload onChange={setFile} preview={preview} setPreview={setPreview} />
              </div>

              {/* Nama */}
              <div>
                <label className="form-label">📦 Nama Barang <span style={{ color: 'var(--red-alert)' }}>*</span></label>
                <input className="form-input" placeholder="cth. Beras Premium 5kg" {...field('nama')} />
                {errors.nama && <div style={{ color: 'var(--red-alert)', fontSize: '0.8rem', marginTop: '0.3rem' }}>⚠️ {errors.nama}</div>}
              </div>

              {/* Harga & Stok */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="form-label">💰 Harga (Rp) <span style={{ color: 'var(--red-alert)' }}>*</span></label>
                  <input className="form-input" type="number" min="0" placeholder="15000" {...field('harga')} />
                  {errors.harga && <div style={{ color: 'var(--red-alert)', fontSize: '0.8rem', marginTop: '0.3rem' }}>⚠️ {errors.harga}</div>}
                </div>
                <div>
                  <label className="form-label">📊 Stok <span style={{ color: 'var(--red-alert)' }}>*</span></label>
                  <input className="form-input" type="number" min="0" placeholder="100" {...field('stok')} />
                  {errors.stok && <div style={{ color: 'var(--red-alert)', fontSize: '0.8rem', marginTop: '0.3rem' }}>⚠️ {errors.stok}</div>}
                </div>
              </div>

              {/* Deskripsi */}
              <div>
                <label className="form-label">📝 Deskripsi <span style={{ fontWeight: 400, color: 'var(--text-light)' }}>(opsional)</span></label>
                <textarea
                  className="form-input"
                  rows={3}
                  placeholder="Keterangan tambahan tentang barang ini..."
                  value={form.deskripsi}
                  onChange={e => setForm(f => ({ ...f, deskripsi: e.target.value }))}
                  style={{ resize: 'vertical' }}
                />
              </div>

              {/* Preview harga */}
              {form.harga && Number(form.harga) > 0 && (
                <div style={{ background: 'var(--brown-50)', borderRadius: 10, padding: '0.75rem 1rem', fontSize: '0.875rem', color: 'var(--brown-700)', border: '1px solid var(--brown-100)' }}>
                  💡 Harga: <strong>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Number(form.harga))}</strong>
                </div>
              )}

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '0.5rem' }}>
                <Link href="/" style={{ flex: 1, textDecoration: 'none' }}>
                  <span className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>← Batal</span>
                </Link>
                <button type="submit" className="btn-green" disabled={loading} style={{ flex: 2, justifyContent: 'center' }}>
                  {loading ? <><div style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} /> Menyimpan...</> : '✅ Simpan Barang'}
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

export default function Page() {
  return <AuthGuard><TambahPage /></AuthGuard>;
}
