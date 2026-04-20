'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';

export default function LoginPage() {
  const { user, loading, loginWithGoogle } = useAuth();
  const router = useRouter();
  const [signing, setSigning] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading && user) router.replace('/');
  }, [user, loading, router]);

  const handleLogin = async () => {
    setSigning(true);
    setError('');
    try {
      await loginWithGoogle();
      // Redirect ditangani oleh useEffect di atas
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Login gagal';
      if (msg.includes('popup-closed')) {
        setError('Login dibatalkan. Silakan coba lagi.');
      } else if (msg.includes('network')) {
        setError('Koneksi internet bermasalah. Periksa jaringan Anda.');
      } else {
        setError('Login gagal: ' + msg);
      }
      setSigning(false);
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--cream)' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 40, height: 40, border: '3px solid var(--brown-200)', borderTopColor: 'var(--brown-500)', borderRadius: '50%', animation: 'spin 0.7s linear infinite', margin: '0 auto 1rem' }} />
          <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Memuat...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--cream)',
        padding: '1.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(154,111,46,0.08) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '-15%', left: '-8%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(45,106,79,0.06) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', top: '20%', left: '10%', fontSize: 80, opacity: 0.04, transform: 'rotate(-15deg)' }}>🌾</div>
        <div style={{ position: 'absolute', bottom: '20%', right: '8%', fontSize: 60, opacity: 0.04, transform: 'rotate(10deg)' }}>🛒</div>
      </div>

      <div className="animate-fade-up" style={{ width: '100%', maxWidth: 420, position: 'relative', zIndex: 1 }}>
        {/* Logo & Brand */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div
            style={{
              width: 72,
              height: 72,
              background: 'linear-gradient(135deg, #9a6f2e 0%, #5e3f12 100%)',
              borderRadius: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 36,
              margin: '0 auto 1rem',
              boxShadow: '0 8px 32px rgba(154,111,46,0.3)',
            }}
          >
            🌾
          </div>
          <h1
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.75rem',
              fontWeight: 900,
              color: 'var(--brown-700)',
              margin: '0 0 0.25rem',
            }}
          >
            Toko Sembako
          </h1>
          <p style={{ color: 'var(--text-light)', fontSize: '0.875rem', margin: 0 }}>
            Sistem Manajemen Stok & Inventori
          </p>
        </div>

        {/* Card */}
        <div
          className="card"
          style={{ padding: '2rem', textAlign: 'center' }}
        >
          <h2
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.25rem',
              fontWeight: 700,
              color: 'var(--brown-800)',
              marginBottom: '0.5rem',
            }}
          >
            Selamat Datang 👋
          </h2>
          <p style={{ color: 'var(--text-light)', fontSize: '0.875rem', marginBottom: '1.75rem', lineHeight: 1.6 }}>
            Masuk menggunakan akun Google Anda untuk mengakses sistem manajemen sembako
          </p>

          {/* Google Sign In Button */}
          <button
            onClick={handleLogin}
            disabled={signing}
            style={{
              width: '100%',
              padding: '0.875rem 1.5rem',
              background: signing ? '#f5f5f5' : 'white',
              border: '2px solid #e5e7eb',
              borderRadius: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              cursor: signing ? 'not-allowed' : 'pointer',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: '#374151',
              transition: 'all 0.2s ease',
              boxShadow: signing ? 'none' : '0 2px 8px rgba(0,0,0,0.06)',
              fontFamily: 'DM Sans, sans-serif',
            }}
            onMouseOver={e => { if (!signing) (e.currentTarget as HTMLButtonElement).style.borderColor = '#9a6f2e'; }}
            onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = '#e5e7eb'; }}
          >
            {signing ? (
              <>
                <div style={{ width: 20, height: 20, border: '2.5px solid #d1d5db', borderTopColor: '#9a6f2e', borderRadius: '50%', animation: 'spin 0.7s linear infinite', flexShrink: 0 }} />
                <span>Membuka akun Google...</span>
              </>
            ) : (
              <>
                {/* Google SVG logo */}
                <svg width="20" height="20" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span>Masuk dengan Google</span>
              </>
            )}
          </button>

          {error && (
            <div
              className="animate-fade-in"
              style={{
                marginTop: '1rem',
                padding: '0.75rem 1rem',
                background: '#fff0f0',
                border: '1px solid #fecaca',
                borderRadius: 10,
                fontSize: '0.85rem',
                color: 'var(--red-alert)',
                textAlign: 'left',
              }}
            >
              ⚠️ {error}
            </div>
          )}

          <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--brown-50)', borderRadius: 10, fontSize: '0.8rem', color: 'var(--text-light)', lineHeight: 1.7, textAlign: 'left' }}>
            <strong style={{ color: 'var(--brown-600)' }}>ℹ️ Informasi:</strong><br/>
            Setelah login berhasil, notifikasi akan dikirim otomatis ke Gmail Anda sebagai konfirmasi keamanan.
          </div>
        </div>

        {/* Footer */}
        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.78rem', color: 'var(--text-light)' }}>
          Dengan masuk, Anda menyetujui penggunaan akun Google untuk autentikasi.<br/>
          Data Anda aman dan tidak dibagikan ke pihak ketiga.
        </p>
      </div>
    </div>
  );
}
