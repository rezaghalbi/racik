# 0001 — Mencatat keputusan arsitektur

- Status: accepted
- Tanggal: 2026-10-28

## Konteks

Proyek ini dikerjakan sendiri, dalam irisan waktu terbatas, dan akan dibaca orang lain (recruiter, calon pelanggan, diri sendiri enam bulan kemudian). Keputusan teknis yang tidak dicatat akan hilang konteksnya, lalu dipertanyakan ulang di kemudian hari.

## Keputusan

Setiap keputusan yang punya lebih dari satu alternatif wajar dicatat sebagai ADR, berisi konteks, keputusan, alternatif yang ditolak, dan konsekuensinya.

## Alternatif yang ditolak

| Alternatif | Kenapa ditolak |
|---|---|
| Dokumentasi di kepala | Tidak bisa di-review, hilang saat lupa |
| Satu dokumen desain besar | Cepat basi, sulit diubah sebagian |
| Komentar di kode saja | Tidak terlihat oleh pembaca non-kode |

## Konsekuensi

- Positif: riwayat keputusan bisa ditelusuri; wawancara teknik jadi lebih mudah karena alasannya sudah tertulis.
- Negatif: menambah disiplin menulis; sekitar 10 menit per keputusan.
- Dipantau: ADR yang basi harus diberi status `superseded`, bukan dihapus.
