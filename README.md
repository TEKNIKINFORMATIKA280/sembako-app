# 🌾 Toko Sembako — Panduan Setup

## 🚀 Cara Jalankan
```bash
npm install
node seed.js   # data contoh (opsional)
npm run dev    # buka http://localhost:3000
```

## 🔐 Firebase — Sudah Terpasang
Pastikan di Firebase Console:
1. Authentication → Google → Enabled ✅
2. Authentication → Settings → Authorized domains → tambahkan `localhost`

## 📧 Notifikasi Email (EmailJS)
1. Daftar gratis di https://emailjs.com
2. Buat Email Service (Gmail)
3. Buat Template dengan variabel: to_email, to_name, login_time, app_name, user_email
4. Edit `components/LoginNotifier.tsx` → isi EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY

## 📁 File Penting
- `lib/firebase.ts` — Firebase config
- `lib/AuthContext.tsx` — Global auth state
- `components/AuthGuard.tsx` — Proteksi halaman
- `components/LoginNotifier.tsx` — Kirim email notif login
- `components/Navbar.tsx` — Navbar + user dropdown + logout
