// Konfigurasi Firebase untuk project "Buku Tamu Sekolah"
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDEx-PzhHkPJCsI9faQyxWTZkzhDQnoeqM",
  authDomain: "buku-tamu-sekolah-97e6a.firebaseapp.com",
  projectId: "buku-tamu-sekolah-97e6a",
  storageBucket: "buku-tamu-sekolah-97e6a.firebasestorage.app",
  messagingSenderId: "228502668011",
  appId: "1:228502668011:web:f012802996efdb7fa4f4ae"
};

export const NAMA_SEKOLAH = "SMA Negeri 17 Bulukumba";
export const MOTTO = "Selamat Datang";

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
