# 📧 Setup Notifikasi Email — EmailJS (5 Menit!)

## Langkah 1 — Daftar EmailJS
Buka: https://www.emailjs.com
Klik **Sign Up Free** → daftar pakai Gmail

## Langkah 2 — Buat Email Service
1. Dashboard → **Email Services** → **Add New Service**
2. Pilih **Gmail**
3. Klik **Connect Account** → login Gmail kamu
4. Klik **Create Service**
5. Salin **Service ID** (contoh: `service_abc123`)

## Langkah 3 — Buat Email Template
1. Dashboard → **Email Templates** → **Create New Template**
2. Isi seperti ini:

**To Email:** `{{to_email}}`
**Subject:** `✅ Login Berhasil - {{app_name}}`
**Body:**
```
Halo {{to_name}},

Login ke {{app_name}} berhasil!

📧 Email  : {{user_email}}
🕐 Waktu  : {{login_time}}
🔐 Metode : Google Account

Jika bukan kamu yang login, segera amankan akun Google kamu.

Salam,
Tim Toko Sembako
```

3. Klik **Save** → salin **Template ID** (contoh: `template_xyz789`)

## Langkah 4 — Ambil Public Key
Dashboard → **Account** → **General** → salin **Public Key**

## Langkah 5 — Isi ke Kode
Buka `components/LoginNotifier.tsx`, ganti 3 baris ini:

```typescript
const EMAILJS_SERVICE_ID  = 'service_abc123';   // ← Service ID kamu
const EMAILJS_TEMPLATE_ID = 'template_xyz789';  // ← Template ID kamu
const EMAILJS_PUBLIC_KEY  = 'user_AbCdEfGh';    // ← Public Key kamu
```

## Langkah 6 — Test!
npm run dev → buka localhost:3000 → login Google → cek Gmail! 📬

Plan gratis EmailJS: 200 email/bulan ✅
