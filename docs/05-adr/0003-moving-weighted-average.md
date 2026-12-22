# 0003 — Metode biaya: moving weighted average

- Status: accepted
- Tanggal: 2026-12-22

## Konteks

Racik harus menjawab "berapa HPP satu porsi hari ini" untuk warung/kafe kecil dengan pembelian bahan yang harganya naik-turun dan batch berbeda harga. Sistem juga melacak batch untuk FEFO. Pilihan metode biaya menentukan rumus HPP, pembulatan, dan laporan laba kotor. Pemilik proyek memilih menghitung HPP otomatis sementara harga jual tetap ditentukan pemilik (jarang berubah).

## Keputusan

Racik memakai **moving weighted average per bahan per outlet**:

- `current_avg_cost` disimpan 4 desimal (NUMERIC(19,4)), dibulatkan HALF_UP.
- Avg diperbarui saat barang **masuk** dengan harga berbeda (pembelian; adjustment gain hanya jika avg sudah ada; jika stok ≤ 0 avg = biaya masuk).
- Pengeluaran stok (penjualan, waste, opname loss) **tidak mengubah** avg.
- HPP per porsi varian = `Σ(qty_bahan_efektif × avg)` dengan `qty_bahan_efektif = qty resep / yield_portion + delta modifier varian`; yield bahan diserap ke biaya saat pembelian.
- HPP di-snapshot ke `sale_item.unit_cost` saat transaksi; total biaya penjualan = `Σ unit_cost × qty`.
- Baris biaya `round4(qty × avg)`; total BOM dijumlah lalu dibulatkan 4 desimal; tampilan uang 2 desimal HALF_UP.
- Batch FEFO menentukan **kuantitas batch mana** yang berkurang, bukan nilai HPP.

## Alternatif yang ditolak

| Alternatif | Kenapa ditolak |
|---|---|
| FIFO per batch (COGS = harga batch aktual) | Akurat untuk fluktuasi harga, tetapi butuh ledger biaya per lapisan batch, laporan lebih sulit dijelaskan, dan tidak dipilih pemilik untuk MVP |
| Standard cost (harga tetap per periode) | Tidak cocok untuk harga bahan yang berubah-ubah; butuh proses revaluasi manual |
| Last purchase price | Sederhana, tetapi HPP melonjak tiap pembelian dan tidak mencerminkan nilai persediaan |
| Harga jual otomatis mengikuti HPP | Pemilik menentukan harga jual sendiri; margin hanya ditampilkan di detail resep |

## Konsekuensi

- Positif: satu angka HPP yang stabil dan mudah dijelaskan; satu rumus untuk semua varian; batch tetap mendukung FEFO/waste; snapshot menjaga riwayat laba tidak berubah.
- Negatif: HPP tidak mencerminkan harga batch tertentu; keakuratan bergantung pada disiplin mencatat pembelian; shortage membuat `current_stock` bisa negatif sementara avg tidak berubah.
- Dipantau: selisih `current_stock` vs fisik (opname), frekuensi shortage, dan keluhan margin tidak masuk akal. Jika pemilik menuntut akurasi per batch, ganti ke FIFO dengan ADR baru.
