'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
    router.push('/login');
    setLoggingOut(false);
    setDropdownOpen(false);
  };

  return (
    <nav style={{ background: 'white', borderBottom: '1px solid var(--brown-100)', boxShadow: '0 1px 8px rgba(61,40,8,0.06)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ width: 36, height: 36, background: 'var(--brown-500)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🌾</div>
          <div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1.1rem', color: 'var(--brown-700)', lineHeight: 1.1 }}>Toko Sembako</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-light)', letterSpacing: '0.05em' }}>MANAJEMEN STOK</div>
          </div>
        </Link>

        {/* Nav Items */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>

          {/* Tombol Daftar */}
          <Link
            href="/"
            style={{
              textDecoration: 'none',
              display: 'inline-block',
              padding: '0.4rem 0.9rem',
              borderRadius: 8,
              fontSize: '0.875rem',
              fontWeight: 500,
              color: pathname === '/' ? 'var(--brown-600)' : 'var(--text-light)',
              background: pathname === '/' ? 'var(--brown-100)' : 'transparent',
              transition: 'all 0.2s',
            }}
          >
            📦 Daftar
          </Link>

          {/* Tombol Tambah */}
          <Link
            href="/tambah"
            style={{
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'var(--brown-500)',
              color: 'white',
              padding: '0.45rem 1rem',
              borderRadius: 10,
              fontSize: '0.875rem',
              fontWeight: 500,
              transition: 'all 0.2s ease',
            }}
          >
            + Tambah
          </Link>

          {/* User Dropdown */}
          {user && (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setDropdownOpen(o => !o)}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--brown-50)', border: '1px solid var(--brown-200)', borderRadius: 10, padding: '0.35rem 0.75rem 0.35rem 0.45rem', cursor: 'pointer', transition: 'all 0.2s' }}
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt="" style={{ width: 28, height: 28, borderRadius: '50%', border: '2px solid var(--brown-200)' }} />
                ) : (
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--brown-400)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 13, fontWeight: 700 }}>
                    {user.displayName?.[0] ?? '?'}
                  </div>
                )}
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--brown-700)', maxWidth: 110, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {user.displayName?.split(' ')[0]}
                </span>
                <span style={{ fontSize: 10, color: 'var(--text-light)', display: 'inline-block', transform: dropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>▼</span>
              </button>

              {dropdownOpen && (
                <div
                  className="animate-fade-in"
                  style={{ position: 'absolute', top: 'calc(100% + 8px)', right: 0, background: 'white', border: '1px solid var(--brown-100)', borderRadius: 14, boxShadow: '0 8px 32px rgba(61,40,8,0.12)', width: 240, overflow: 'hidden', zIndex: 100 }}
                >
                  <div style={{ padding: '1rem', borderBottom: '1px solid var(--brown-100)', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="" style={{ width: 42, height: 42, borderRadius: '50%', border: '2px solid var(--brown-200)', flexShrink: 0 }} />
                    ) : (
                      <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'var(--brown-400)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 18, fontWeight: 700, flexShrink: 0 }}>
                        {user.displayName?.[0] ?? '?'}
                      </div>
                    )}
                    <div style={{ overflow: 'hidden' }}>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--brown-800)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.displayName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.email}</div>
                    </div>
                  </div>
                  <div style={{ padding: '0.5rem' }}>
                    <button
                      onClick={handleLogout}
                      disabled={loggingOut}
                      style={{ width: '100%', padding: '0.65rem 0.75rem', background: 'transparent', border: 'none', borderRadius: 8, cursor: loggingOut ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--red-alert)', fontWeight: 500, fontFamily: 'DM Sans, sans-serif', transition: 'background 0.15s' }}
                      onMouseOver={e => (e.currentTarget.style.background = '#fff0f0')}
                      onMouseOut={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      {loggingOut ? (
                        <><div style={{ width: 16, height: 16, border: '2px solid #fca5a5', borderTopColor: 'var(--red-alert)', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} /> Keluar...</>
                      ) : (
                        <><span>🚪</span> Keluar dari Akun</>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {dropdownOpen && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 99 }} onClick={() => setDropdownOpen(false)} />
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
