# AI Calorie Tracker

Aplikasi web untuk melacak kalori dan nutrisi dengan bantuan AI, dibangun menggunakan React dan Firebase.

## Fitur Utama

### 🔐 Autentikasi
- **Login/Register Manual**: Form dengan validasi email dan password
- **Login/Register Google**: Integrasi dengan Google OAuth
- **Proteksi Route**: Halaman yang memerlukan autentikasi

### 👤 Profil Pengguna
- **Setup Profil**: Form lengkap untuk data pengguna baru
- **Informasi Dasar**: Nama, email, tanggal lahir, gender
- **Data Fisik**: Tinggi badan, berat badan
- **Preferensi**: Intensitas aktivitas, tujuan (naik/turun/pertahankan berat badan)
- **Waktu Makan**: Konfigurasi waktu makan dengan notifikasi (opsional)

### 📊 Dashboard
- **Sidebar Navigasi**: Menu lengkap di setiap halaman
- **Sambutan Personal**: Berdasarkan nama dan waktu
- **Statistik Harian**: Target kalori, kalori dikonsumsi, sisa kalori
- **Progress Bar**: Visualisasi progress kalori harian
- **Riwayat Makanan**: List makanan yang dikonsumsi hari ini
- **Aksi Cepat**: Link ke fitur utama

### 🍽️ Input Makanan
- **Pencarian Makanan**: Database nutrisi makanan
- **Form Input**: Nama, jumlah, satuan, waktu makan
- **Perhitungan Otomatis**: Kalori dan makronutrien
- **Validasi**: Form validation dan error handling

### 📈 Target Nutrisi
- **Perhitungan BMR/TDEE**: Berdasarkan data profil pengguna
- **Target Kalori**: Disesuaikan dengan tujuan pengguna
- **Progress Makronutrien**: Protein, karbohidrat, lemak
- **Visualisasi**: Progress bar dan grafik

### 🤖 Chatbot AI
- **AI Assistant**: Responsif dan kontekstual
- **Analisis Nutrisi**: Berdasarkan data pengguna
- **Rekomendasi**: Tips dan saran nutrisi
- **Quick Questions**: Pertanyaan cepat yang sering ditanyakan

### 📋 Riwayat Makanan
- **Filter Tanggal**: Pilih tanggal spesifik
- **Pencarian**: Cari berdasarkan nama makanan
- **Grup Waktu Makan**: Organisasi berdasarkan waktu makan
- **Manajemen**: Hapus makanan yang salah input

### 👥 Profil
- **Edit Profil**: Update informasi pengguna
- **Informasi Akun**: Data akun dan tanggal bergabung
- **Waktu Makan**: Kelola notifikasi waktu makan

## Teknologi yang Digunakan

- **Frontend**: React 18, React Router DOM
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Authentication, Firestore)
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Date Handling**: date-fns
- **Build Tool**: Vite

## Instalasi dan Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd ai-calorie-tracker
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Firebase
1. Buat project di [Firebase Console](https://console.firebase.google.com)
2. Enable Authentication (Email/Password dan Google)
3. Enable Firestore Database
4. Copy konfigurasi Firebase ke `src/config/firebase.js`

### 4. Konfigurasi Firebase
Edit file `src/config/firebase.js`:
```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
}
```

### 5. Jalankan Aplikasi
```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

## Struktur Proyek

```
src/
├── components/          # Komponen reusable
│   ├── ProtectedRoute.jsx
│   └── Sidebar.jsx
├── contexts/           # Context untuk state management
│   ├── AuthContext.jsx
│   ├── UserContext.jsx
│   └── MealContext.jsx
├── config/            # Konfigurasi
│   └── firebase.js
├── pages/             # Halaman aplikasi
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── ProfileSetup.jsx
│   ├── Dashboard.jsx
│   ├── FoodInput.jsx
│   ├── FoodHistory.jsx
│   ├── NutritionTarget.jsx
│   ├── Chatbot.jsx
│   └── Profile.jsx
├── App.jsx            # Komponen utama
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## Fitur Database

### Collections Firestore

#### `users`
```javascript
{
  uid: string,
  email: string,
  displayName: string,
  height: number,
  weight: number,
  birthDate: string,
  gender: 'male' | 'female',
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active',
  goal: 'lose' | 'maintain' | 'gain',
  mealTimes: Array<{name: string, time: string}>,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

#### `meals`
```javascript
{
  userId: string,
  foodName: string,
  quantity: number,
  unit: string,
  mealTime: string,
  time: string,
  calories: number,
  protein: number,
  carbs: number,
  fat: number,
  date: string, // YYYY-MM-DD format
  createdAt: timestamp
}
```

## Fitur AI (Simulasi)

Saat ini menggunakan simulasi AI response. Untuk implementasi nyata:

1. **OpenAI API**: Integrasikan dengan OpenAI GPT
2. **Database Nutrisi**: Gunakan API seperti Edamam, Spoonacular, atau USDA
3. **Notifikasi**: Implementasi push notifications untuk waktu makan

## Pengembangan

### Scripts Available
- `npm run dev` - Development server
- `npm run build` - Build untuk production
- `npm run preview` - Preview build production
- `npm run lint` - ESLint

### Environment Variables
Buat file `.env.local` untuk konfigurasi:
```
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your-app-id
```

## Kontribusi

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## Lisensi

Distributed under the MIT License. See `LICENSE` for more information.

## Kontak

- Email: your-email@example.com
- Project Link: [https://github.com/yourusername/ai-calorie-tracker](https://github.com/yourusername/ai-calorie-tracker)



