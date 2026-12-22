# 09 — Desain UX & alur

> Status: disepakati pemilik 2026-12-22 (brainstorm). Menunggu review bareng setelah build pertama.
> Dasar: `docs/riset/2026-12-kompetitor-ux.md`, `docs/riset/2026-11-riset-pasar.md`.
> Stack acuan: ADR-0005 (TypeScript full-stack, satu aplikasi role-based, PWA + Capacitor-ready).

## Prinsip UX — menambal kelemahan kompetitor

| Kelemahan kompetitor (bukti di riset) | Tambalan Racik |
|---|---|
| Alur transaksi panjang (Kasir Pintar 14 langkah; Moka Sales Type + Save) | Layar kasir satu tampilan; target ≤ 3 tap untuk 1 item tunai: tap menu → Bayar → Uang Pas |
| Backoffice/aplikasi terpisah (Moka, Majoo, Kasir Pintar, Olsera) | Semua pengaturan ada di aplikasi yang sama; pemilik masuk mode **Kelola** dengan PIN dari perangkat yang sama |
| Fitur dasar dikunci tier/add-on | Satu harga; resep/HPP, batch/FEFO, diskon, shift, offline queue, cetak tidak dipecah |
| Update merusak alur/data | Migrasi forward-only, perubahan API versioned, test regresi alur transaksi wajib; changelog in-app |
| Stok selisih | Konsumsi stok atomik dalam transaksi DB; asal perubahan stok (batch, movement) dapat ditelusuri |
| Onboarding butuh trainer | Panduan in-app 3 langkah (produk, printer opsional, transaksi pertama) + mode latihan untuk kasir baru |
| Offline mahal/berisiko hilang | Antrean transaksi offline lokal + sinkron otomatis, status jelas di top bar |
| Harga tersembunyi | Satu halaman harga total, tanpa plugin kejutan |

## Struktur aplikasi

- **Satu codebase, satu aplikasi** (PWA installable Android-first; dibungkus Capacitor saat Bluetooth SPP dibutuhkan; bisa dibuka di browser laptop).
- Peran menentukan tampilan:
  - **Kasir** → langsung layar kasir (satu layar, tanpa tab).
  - **Pemilik** → layar kasir + menu **Kelola** (kategori/menu/resep, bahan & stok, pembelian, waste/opname, laporan, staf, pengaturan printer/outlet).
- Perangkat kasir bisa dikunci di mode kasir; pindah ke mode pemilik butuh PIN pemilik.

## Login

- **Pemilik**: daftar dengan nama, email/HP, password, nama outlet, timezone (default `Asia/Jakarta`).
- **Kasir**: dibuat pemilik (nama + PIN). Login: pilih nama kasir (atau outlet + kasir) + PIN.
- Perangkat yang sudah login diingat agar mode kasir langsung terbuka (token disimpan aman); logout manual tersedia.
- Percobaan PIN salah dibatasi (mis. 5x → tunggu 1 menit).

## Alur 1 — Onboarding pemilik (< 5 menit, bisa dilewati)

1. Buat outlet & akun pemilik (nama outlet, timezone, nama, email/HP, password).
2. Tambah menu pertama: nama, kategori, harga (atau pakai menu contoh).
3. Opsional: tambah bahan + konversi + resep → HPP langsung terlihat di detail resep.
4. Opsional: sambungkan printer → tes cetak.
5. Selesai → layar kasir siap. Checklist di **Kelola** menunjukkan langkah yang belum.

## Alur 2 — Buka shift

- Wajib sebelum transaksi. Prompt modal awal tunai (boleh 0).
- Satu shift aktif per kasir. Offline: buka shift tercatat lokal dan ikut antrean sinkron.

## Alur 3 — Layar kasir (satset)

Layout satu layar:
- **Top bar**: nama outlet, status Online/Offline, status antrean sinkron, tombol lock/akun.
- **Baris pencarian** + **chip kategori** (semua/kategori; horizontal scroll).
- **Grid menu** (kartu besar, touch target ≥ 48dp, badge harga; menu bervarian membuka sheet varian).
- **Keranjang bawah**: jumlah item, total, tombol **Bayar** — selalu terlihat.

Langkah transaksi:
1. Tap menu (atau pilih varian di sheet) → item masuk keranjang (+1).
2. Ulangi untuk item lain. Tap item di keranjang → stepper qty / hapus / diskon item / catatan.
3. Tap **Bayar** → bottom sheet pembayaran.
4. Pilih metode; untuk tunai tap nominal cepat (**Uang Pas**, pembulatan ke atas 20rb/50rb/100rb) → kembalian tampil.
5. Tap **Selesai** → transaksi disimpan (stok FEFO atomik, HPP di-snapshot) → struk cetak otomatis (bila printer aktif) → keranjang kosong, siap transaksi berikutnya.

Aturan:
- Target: 1 item tunai = tap item → Bayar → Uang Pas → Selesai (≤ 3–4 tap).
- Diskon item & catatan di balik aksi di keranjang; diskon transaksi di balik satu tombol di layar bayar.
- Tidak ada tipe pesanan/meja, tidak ada park order di MVP.
- Koreksi hanya sebelum bayar; setelah bayar transaksi tidak bisa dibatalkan di MVP (lihat `docs/02-scope.md`).
- Produk tanpa varian memakai varian implisit **Reguler**.
- Grid menampilkan menu aktif terurut `sort_order`; pencarian mencocokkan nama menu/varian (min 2 karakter) tanpa pindah layar.

## Alur 4 — Pembayaran

- Model `Payment` fleksibel (`method`, `amount`, `reference`, `cash_tendered`, `change`) — siap multi-metode; MVP satu metode per transaksi.
- Metode MVP:
  - **Tunai**: nominal cepat; kembalian = `cash_tendered − total`.
  - **QRIS statis**: gambar QRIS merchant (diunggah pemilik di Pengaturan) ditampilkan; kasir centang "dana diterima".
  - **Transfer manual**: menampilkan informasi rekening owner; kasir konfirmasi "dana diterima".
- Integrasi QRIS dinamis/payment gateway menyusul sebagai adapter baru tanpa mengubah alur/DB.

## Alur 5 — Offline

- Katalog, harga, resep, metode pembayaran, dan data shift aktif di-cache lokal (IndexedDB) untuk dipakai saat offline.
- Saat offline: transaksi disimpan lokal dengan **Idempotency-Key** (UUID v7), struk tercetak lokal, badge "menunggu sinkron".
- Saat online: antrean dikirim berurutan; server memproses penjualan (potong stok FEFO + shortage bila kurang).
- Jika server menemukan kekurangan stok saat sinkron → transaksi tetap tercatat, selisih dicatat sebagai `shortage`, pemilik diberi tanda.
- Tidak ada full offline-first untuk data master/laporan di MVP.

## Alur 6 — Tutup shift

1. Kasir tap **Tutup shift**.
2. Tampil ringkasan: total penjualan per metode, jumlah transaksi, tunai seharusnya = modal awal + penjumlahan tunai bersih (tendered − kembalian).
3. Kasir input **uang fisik** di laci → tampil selisih (lebih/kurang).
4. Konfirmasi → shift `CLOSED`; opsional cetak ringkasan. Pemilik melihat riwayat & selisih.

## Alur 7 — Mode pemilik (Kelola)

- **Kategori & menu**: kategori (nama, urutan); menu (nama, kategori, aktif); varian (nama, harga jual, urutan); resep dasar (bahan + qty + satuan) dan `yield_portion`; modifier varian (delta bahan, boleh negatif; validasi total per varian ≥ 0). HPP & margin hanya tampil di detail resep/menu (bukan di daftar menu).
- **Bahan**: nama, satuan dasar (`g`/`ml`/`pcs`), yield %, daftar konversi (satuan beli/satuan rumah tangga → faktor ke satuan dasar), avg saat ini.
- **Pembelian**: bahan, satuan beli, qty, harga total/satuan, tanggal kedaluwarsa (opsional) → membuat batch baru, menghitung avg ulang.
- **Stok**: daftar bahan + batch (sisa, kedaluwarsa, harga batch); batch kedaluwarsa ditandai; catat waste per batch; opname per bahan (fisik vs sistem, selisih otomatis).
- **Laporan**: laba kotor harian per menu (pendapatan bersih − HPP), penjualan harian, riwayat shift & selisih kas, selisih stok (waste/shortage/opname).
- **Staf**: tambah/nonaktifkan kasir, reset PIN.
- **Pengaturan**: nama outlet, timezone, gambar QRIS statis, rekening transfer, printer (default, tes cetak), auto-print on/off, changelog.

## Alur 8 — Cetak struk

- Auto-print setelah bayar (default aktif bila printer tersambung); cetak ulang dari riwayat transaksi.
- Adapter cetak (urut fallback): LAN ESC/POS → RawBT (Android) → Capacitor Bluetooth SPP → dialog print browser (non-thermal).
- Format 58mm: nama outlet, waktu lokal, nomor transaksi, daftar item (nama, varian, qty, harga), diskon, total, metode & tunai/kembalian, terima kasih.

## Perangkat & matriks cetak

- Target utama: tablet & HP **Android** (Chrome). Tanpa dukungan iOS di MVP.
- PWA murni di browser: cetak via RawBT/LAN bridge; **printer Bluetooth SPP murah butuh wrapper Capacitor**.
- Detail jebakan cetak: `docs/riset/2026-12-kompetitor-ux.md` dan tabel di riwayat brainstorm.
