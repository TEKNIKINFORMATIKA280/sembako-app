'use client';
import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Toast from '@/components/Toast';
import AuthGuard from '@/components/AuthGuard';

interface Sembako {
  id: string; nama: string; harga: number; stok: number;
  deskripsi?: string; gambar?: string; created_at: string; updated_at: string;
}

function formatRupiah(n: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n);
}
function formatDate(d: string) {
  return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function DetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [item, setItem] = useState<Sembako | null>(null);
  const [fetching, setFetching] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    fetch(`/api/sembako/${id}`)
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setItem)
      .catch(() => setToast({ msg: 'Data tidak ditemukan', type: 'error' }))
      .finally(() => setFetching(false));
  }, [id]);

  const handleDelete = async () => {
    if (!item || !confirm(`Hapus "${item.nama}"? Data tidak bisa dikembalikan.`)) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/sembako/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      setToast({ msg: `"${item.nama}" berhasil dihapus`, type: 'success' });
      setTimeout(() => router.push('/'), 1200);
    } catch {
      setToast({ msg: 'Gagal menghapus data', type: 'error' });
      setDeleting(false);
    }
  };

  const stokStatus = item
    ? item.stok === 0 ? { label: 'Stok Habis', color: '#c1121f', bg: '#fee2e2' }
      : item.stok <= 10 ? { label: 'Stok Menipis', color: '#a16207', bg: '#fef9c3' }
      : { label: 'Tersedia', color: '#15803d', bg: '#dcfce7' }
    : null;

  if (fetching) return (
    <>
      <Navbar />
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <div style={{ width: 36, height: 36, border: '3px solid var(--brown-200)', borderTopColor: 'var(--brown-500)', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
      </div>
    </>
  );

  if (!item) return (
    <>
      <Navbar />
      <div style={{ maxWidth: 600, margin: '4rem auto', padding: '0 1.5rem', textAlign: 'center' }}>
        <div style={{ fontSize: 64 }}>😕</div>
        <h2 style={{ color: 'var(--brown-600)' }}>Data tidak ditemukan</h2>
        <Link href="/"><span className="btn-primary" style={{ marginTop: '1rem' }}>← Kembali ke Daftar</span></Link>
      </div>
    </>
  );

  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 800, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div className="animate-fade-up">
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--text-light)' }}>
            <Link href="/" style={{ color: 'var(--brown-500)', textDecoration: 'none' }}>Daftar</Link>
            <span>›</span>
            <span>{item.nama}</span>
          </div>

          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', minHeight: 360 }}>
              {/* Image */}
              <div style={{ background: 'var(--brown-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 300 }}>
                {item.gambar ? (
                  <img src={`/uploads/${item.gambar}`} alt={item.nama} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ fontSize: 80, opacity: 0.3 }}>🛒</div>
                )}
              </div>

              {/* Info */}
              <div style={{ padding: '2rem' }}>
                {stokStatus && (
                  <span style={{ background: stokStatus.bg, color: stokStatus.color, padding: '0.25rem 0.75rem', borderRadius: 999, fontSize: '0.78rem', fontWeight: 600, display: 'inline-block', marginBottom: '1rem' }}>
                    {stokStatus.label}
                  </span>
                )}
                <h1 style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--brown-800)', marginBottom: '0.5rem', lineHeight: 1.2 }}>
                  {item.nama}
                </h1>
                {item.deskripsi && (
                  <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    {item.deskripsi}
                  </p>
                )}

                {/* Price & Stock */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ background: 'var(--brown-50)', borderRadius: 12, padding: '1rem', border: '1px solid var(--brown-100)' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: '0.25rem' }}>HARGA</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--brown-600)' }}>{formatRupiah(item.harga)}</div>
                  </div>
                  <div style={{ background: 'var(--brown-50)', borderRadius: 12, padding: '1rem', border: '1px solid var(--brown-100)' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: '0.25rem' }}>STOK</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700, color: item.stok === 0 ? 'var(--red-alert)' : 'var(--brown-700)' }}>{item.stok} unit</div>
                  </div>
                </div>

                {/* Dates */}
                <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginBottom: '1.5rem', lineHeight: 1.8 }}>
                  <div>📅 Ditambahkan: {formatDate(item.created_at)}</div>
                  <div>🔄 Diperbarui: {formatDate(item.updated_at)}</div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <Link href={`/edit/${item.id}`} style={{ flex: 1, textDecoration: 'none' }}>
                    <span className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>✏️ Edit Barang</span>
                  </Link>
                  <button className="btn-danger" onClick={handleDelete} disabled={deleting} style={{ flex: 1, justifyContent: 'center' }}>
                    {deleting ? <div style={{ width: 16, height: 16, border: '2px solid #fca5a5', borderTopColor: 'var(--red-alert)', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} /> : '🗑️ Hapus'}
                  </button>
                </div>

                <Link href="/" style={{ display: 'block', marginTop: '0.75rem', textAlign: 'center', color: 'var(--text-light)', textDecoration: 'none', fontSize: '0.85rem' }}>
                  ← Kembali ke Daftar
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </>
  );
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return <AuthGuard><DetailPage params={params} /></AuthGuard>;
}
