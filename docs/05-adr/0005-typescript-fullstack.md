# 0005 — Stack TypeScript full-stack: NestJS + React/Vite PWA

- Status: accepted
- Tanggal: 2026-12-22
- Menggantikan stack awal di `AGENTS.md` (Kotlin 2.3.21 + Spring Boot 4.1.2 + Gradle + Flyway)

## Konteks

Pemilik mengevaluasi ulang stack dari nol dengan kriteria bisnis: kecepatan membangun fitur kasir, biaya hosting yang mendukung harga jual rendah, satu orang yang sanggup merawat, presisi uang, dan tidak ada jebakan pengembangan jangka panjang. Riset kompetitor menunjukkan kelemahan utama ada di **UX dan perangkat**: kasir butuh PWA Android-first (tablet & HP) yang satset, satu aplikasi role-based tanpa backoffice terpisah, antrean transaksi offline, dan cetak struk thermal (Bluetooth SPP/LAN). Scaffold Kotlin yang ada baru berisi satu controller dan satu migrasi baseline sehingga biaya pindah stack kecil.

## Keputusan

Racik memakai **TypeScript full-stack** dalam satu repo:

- **Backend**: NestJS (modular monolith `catalog`, `recipe`, `sales`, `reporting`, aturan dependensi ADR-0002), Drizzle ORM, PostgreSQL 17, `decimal.js` untuk uang/kuantitas, migrasi SQL forward-only bernomor.
- **Frontend**: React + Vite PWA (installable, Android-first, responsive tablet/HP), Tailwind CSS; dirancang **Capacitor-ready** dengan lapisan adapter cetak (LAN ESC/POS → RawBT → Capacitor Bluetooth SPP).
- **Satu aplikasi role-based** untuk kasir dan pemilik (login ditentukan peran; mode pemilik di balik PIN).
- **Test**: Vitest (unit), Supertest (API), Playwright (alur kritis), Postgres asli via Testcontainers/Postgres container di CI.
- **CI/CD**: GitHub Actions (build, test, lint) menggantikan Gradle; verifikasi tetap cloud-only.
- **Auth**: token opaque bearer yang disimpan hash di DB (detail final sebelum slice auth).
- **Migration**: file SQL forward-only; nama file berurutan (`0001_...sql` dst.) — aturan "migrasi lama tidak boleh diubah" tetap berlaku.

## Alternatif yang ditolak

| Alternatif | Kenapa ditolak |
|---|---|
| Tetap Kotlin + Spring Boot | Paling lambat ke UI kasir/back office; back office harus dibangun sendiri; JVM lebih boros RAM; dua bahasa untuk PWA |
| Django (Python) + React PWA | Admin gratis bagus, tetapi backoffice terpisah justru pola yang dikritik riset; dua bahasa; lebih banyak komponen |
| Next.js monolith | Satu aplikasi, cepat, tetapi batas modul `catalog/recipe/sales/reporting` lebih sulit dijaga dan antrean offline/print adapter lebih alami di app + API terpisah |
| Supabase BaaS sebagai inti | Logika HPP/FEFO di RLS/RPC sulit dites & dipertanggungjawabkan, risiko terkunci vendor |
| Ktor / Go / Laravel | Ktor kurang baterai; Go/PHP lebih lambat untuk fitur dari nol atau tidak familier |

## Konsekuensi

- Positif: satu bahasa untuk API + UI + wrapper Android; tipe/kontrak bisa dibagi; PWA ringan dan cepat; deploy 1 layanan (API menyajikan aset statis) + Postgres; ekosistem & bantuan besar.
- Negatif: presisi uang harus lewat `decimal.js` + disiplin test; scaffold Kotlin/Gradle/Flyway harus dihapus/diganti; CI perlu ditulis ulang; NestJS tetap butuh struktur manual agar tidak jadi "magic".
- Dipantau: ukuran bundle PWA & waktu muat di HP murah; jumlah dependency (wajib tanya sebelum menambah); kualitas test pembulatan `decimal.js`; dukungan cetak Bluetooth SPP lewat Capacitor.
