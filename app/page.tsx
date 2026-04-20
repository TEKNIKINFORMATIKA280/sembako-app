'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Toast from '@/components/Toast';
import AuthGuard from '@/components/AuthGuard';

interface Sembako {
  id: string;
  nama: string;
  harga: number;
  stok: number;
  deskripsi?: string;
  gambar?: string;
  created_at: string;
}

interface ApiResponse {
  data: Sembako[];
  total: number;
  page: number;
  limit: number;
}

function formatRupiah(n: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n);
}

function StokBadge({ stok }: { stok: number }) {
  if (stok === 0) return <span className="badge badge-red">Habis</span>;
  if (stok <= 10) return <span className="badge badge-yellow">Menipis ({stok})</span>;
  return <span className="badge badge-green">Tersedia ({stok})</span>;
}

function HomePage() {
  const [items, setItems] = useState<Sembako[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const limit = 8;

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: String(limit) });
      if (search) params.set('q', search);
      const res = await fetch(`/api/sembako?${params}`);
      const json: ApiResponse = await res.json();
      setItems(json.data);
      setTotal(json.total);
    } catch {
      setToast({ msg: 'Gagal memuat data', type: 'error' });
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  const handleDelete = async (id: string, nama: string) => {
    if (!confirm(`Hapus "${nama}"? Data tidak bisa dikembalikan.`)) return;
    setDeleting(id);
    try {
      const res = await fetch(`/api/sembako/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      setToast({ msg: `"${nama}" berhasil dihapus`, type: 'success' });
      fetchData();
    } catch {
      setToast({ msg: 'Gagal menghapus data', type: 'error' });
    } finally {
      setDeleting(null);
    }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem 1.5rem' }}>

        {/* Header */}
        <div className="animate-fade-up" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h1 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--brown-700)', margin: 0, lineHeight: 1.1 }}>
                Daftar Sembako
              </h1>
              <p style={{ color: 'var(--text-light)', margin: '0.4rem 0 0', fontSize: '0.9rem' }}>
                Total {total} jenis barang tersimpan
              </p>
            </div>

            <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                className="form-input"
                placeholder="🔍 Cari barang..."
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                style={{ width: 220 }}
              />
              <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>Cari</button>
              {search && (
                <button type="button" className="btn-secondary" onClick={() => { setSearch(''); setSearchInput(''); setPage(1); }}>✕</button>
              )}
            </form>
          </div>
          {search && (
            <div style={{ marginTop: '0.75rem', fontSize: '0.875rem', color: 'var(--text-light)' }}>
              Hasil untuk: <strong style={{ color: 'var(--brown-600)' }}>"{search}"</strong> — {total} ditemukan
            </div>
          )}
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          {[
            { label: 'Total Produk', value: total, icon: '📦', color: 'var(--brown-500)' },
            { label: 'Stok Menipis', value: items.filter(i => i.stok > 0 && i.stok <= 10).length, icon: '⚠️', color: '#d97706' },
            { label: 'Stok Habis', value: items.filter(i => i.stok === 0).length, icon: '🚫', color: 'var(--red-alert)' },
          ].map((stat) => (
            <div key={stat.label} className="card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontSize: 24 }}>{stat.icon}</span>
              <div>
                <div style={{ fontSize: '1.4rem', fontWeight: 700, color: stat.color, lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: 2 }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '4rem', gap: '1rem' }}>
            <div style={{ width: 36, height: 36, border: '3px solid var(--brown-200)', borderTopColor: 'var(--brown-500)', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
            <span style={{ color: 'var(--text-light)' }}>Memuat data...</span>
          </div>
        ) : items.length === 0 ? (
          <div className="card animate-fade-in" style={{ padding: '4rem', textAlign: 'center' }}>
            <div style={{ fontSize: 64, marginBottom: '1rem' }}>🌾</div>
            <h2 style={{ color: 'var(--brown-600)', marginBottom: '0.5rem' }}>
              {search ? 'Barang tidak ditemukan' : 'Belum ada data sembako'}
            </h2>
            <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>
              {search ? `Tidak ada hasil untuk "${search}"` : 'Mulai tambahkan barang pertama Anda'}
            </p>
            {!search && <Link href="/tambah"><span className="btn-primary">+ Tambah Barang Pertama</span></Link>}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
            {items.map((item, i) => (
              <div key={item.id} className="card animate-fade-up" style={{ overflow: 'hidden', animationDelay: `${i * 0.05}s` }}>
                <div style={{ position: 'relative', height: 160, background: 'var(--brown-50)' }}>
                  {item.gambar ? (
                    <img src={`/uploads/${item.gambar}`} alt={item.nama} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, color: 'var(--brown-300)' }}>🛒</div>
                  )}
                  <div style={{ position: 'absolute', top: 8, right: 8 }}><StokBadge stok={item.stok} /></div>
                </div>
                <div style={{ padding: '1rem' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--brown-800)', marginBottom: '0.25rem', fontFamily: 'Playfair Display, serif', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.nama}
                  </h3>
                  {item.deskripsi && (
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginBottom: '0.5rem', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {item.deskripsi}
                    </p>
                  )}
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--brown-600)', marginBottom: '0.75rem' }}>
                    {formatRupiah(item.harga)}
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <Link href={`/detail/${item.id}`} style={{ textDecoration: 'none', flex: 1 }}>
                      <span className="btn-secondary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.8rem', padding: '0.4rem' }}>👁️ Detail</span>
                    </Link>
                    <Link href={`/edit/${item.id}`} style={{ textDecoration: 'none', flex: 1 }}>
                      <span className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.8rem', padding: '0.4rem' }}>✏️ Edit</span>
                    </Link>
                    <button className="btn-danger" onClick={() => handleDelete(item.id, item.nama)} disabled={deleting === item.id} style={{ padding: '0.4rem 0.6rem', fontSize: '0.8rem' }}>
                      {deleting === item.id ? <div style={{ width: 14, height: 14, border: '2px solid #fca5a5', borderTopColor: 'var(--red-alert)', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} /> : '🗑️'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.4rem', marginTop: '1rem' }}>
            <button className="btn-secondary" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: '0.5rem 0.9rem' }}>‹ Prev</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)} style={{ padding: '0.5rem 0.9rem', borderRadius: 8, border: '1px solid var(--brown-200)', background: page === p ? 'var(--brown-500)' : 'white', color: page === p ? 'white' : 'var(--text-mid)', fontWeight: 600, cursor: 'pointer', fontSize: '0.875rem' }}>{p}</button>
            ))}
            <button className="btn-secondary" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{ padding: '0.5rem 0.9rem' }}>Next ›</button>
          </div>
        )}
      </main>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </>
  );
}

export default function Page() {
  return <AuthGuard><HomePage /></AuthGuard>;
}
