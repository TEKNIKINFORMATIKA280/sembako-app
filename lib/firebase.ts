import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDIRwA3Z74j_nIxvYB91iaO3uNk5X4EqH8",
  authDomain: "sembako-app.firebaseapp.com",
  projectId: "sembako-app",
  storageBucket: "sembako-app.firebasestorage.app",
  messagingSenderId: "456603143602",
  appId: "1:456603143602:web:8d10401da068514014e8ab",
  measurementId: "G-WRVKDL20MT",
};

// Cegah inisialisasi duplikat
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// Tambahkan scope email agar kita bisa kirim notifikasi
googleProvider.addScope("email");
googleProvider.addScope("profile");

// Paksa pilih akun Google setiap login
googleProvider.setCustomParameters({ prompt: "select_account" });

export { auth, googleProvider };
