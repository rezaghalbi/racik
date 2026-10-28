# 0002 — Modular monolith, bukan microservices

- Status: accepted
- Tanggal: 2026-10-28

## Konteks

Racik menangani empat area yang berbeda secara konsep: katalog bahan, resep, penjualan, dan pelaporan biaya. Aplikasi dikerjakan satu orang, dengan target awal satu outlet dan puluhan pelanggan. Tim belum ada, dan belum ada bukti bahwa bagian mana pun perlu diskalakan terpisah.

## Keputusan

Satu aplikasi Spring Boot yang dapat di-deploy, dengan batas modul yang jelas di level paket (`catalog`, `recipe`, `sales`, `reporting`) dan aturan dependensi satu arah. Setiap modul hanya berkomunikasi lewat antarmuka publik, bukan memanggil repository modul lain.

## Alternatif yang ditolak

| Alternatif | Kenapa ditolak |
|---|---|
| Microservices sejak awal | Biaya operasional (deploy, tracing, jaringan) tidak sebanding dengan skala; juga menyulitkan transaksi lintas modul |
| Satu paket tanpa batas modul | Cepat, tetapi menjadi tidak terkelola setelah 10+ entitas |
| Serverless function per endpoint | Cold start dan keterbatasan koneksi database menyulitkan operasi POS |
| Modular monolith + message broker | Kompleksitas tambahan sebelum ada kebutuhan nyata |

## Konsekuensi

- Positif: satu pipeline, satu deployment, transaksi database konsisten, mudah di-debug sendiri.
- Positif: batas modul tetap memungkinkan pemisahan menjadi service tersendiri nanti bila ada alasan nyata.
- Negatif: seluruh aplikasi diskalakan bersama; satu modul berat dapat memengaruhi yang lain.
- Dipantau: bila modul `reporting` mulai mengganggu latensi transaksi, itu menjadi pemicu untuk memisahkannya — dan keputusan itu harus dicatat sebagai ADR baru.
