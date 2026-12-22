# 0004 — Konsumsi stok saat transaksi

- Status: accepted
- Tanggal: 2026-12-22

## Konteks

Satu penjualan harus mengurangi beberapa bahan dengan satuan dan batch berbeda. Sistem perlu memutuskan kapan stok dikonsumsi (saat transaksi atau job terjadwal), bagaimana batch dipilih, bagaimana perilaku saat stok kurang/kedaluwarsa, dan bagaimana transaksi offline dari kasir disinkronkan. Riset kompetitor menunjukkan stok selisih dan offline yang hilang adalah keluhan utama pengguna POS.

## Keputusan

Konsumsi stok terjadi **sinkron di dalam transaksi database saat penjualan disimpan**:

1. Saat `SALE` dibuat, hitung kebutuhan bahan tiap `SALE_ITEM` (resep dasar ÷ `yield_portion` + modifier varian) × qty.
2. Alokasikan ke batch **FEFO**: `qty_remaining > 0`, tidak kedaluwarsa, urut `expires_at ASC NULLS LAST`, `received_at ASC`, `id ASC`.
3. Kurangi `qty_remaining`; tulis `STOCK_MOVEMENT` per batch (`SALE_CONSUMPTION`).
4. Bila stok kurang: peringatkan kasir dan izinkan setelah konfirmasi; batch dipotong sampai 0, kekurangan dicatat sebagai `STOCK_MOVEMENT` `SHORTAGE` (batch NULL, qty negatif, unit_cost = avg). `qty_remaining` batch tidak pernah negatif.
5. Batch kedaluwarsa tidak dialokasikan; ditandai untuk waste/koreksi pemilik.
6. Transaksi offline disimpan lokal dengan `Idempotency-Key` (UUID v7) dan direplay ke endpoint penjualan saat online; server memproses antrean berurutan secara idempoten.

Semua langkah 1–4 berada dalam satu transaksi DB dengan penulisan `SALE`, `SALE_ITEM`, `PAYMENT`, dan snapshot HPP.

## Alternatif yang ditolak

| Alternatif | Kenapa ditolak |
|---|---|
| Kurangi stok lewat job terjadwal (eventual consistency) | Risiko stok basi/selisih, laporan tidak langsung benar, dan menambah komponen worker |
| Pilih batch FIFO (berdasarkan tanggal terima) | Mengabaikan kedaluwarsa; FEFO adalah kebutuhan produk |
| Blokir penjualan bila stok kurang | Warung bisa berhenti jualan hanya karena stok belum sempat dicatat; pemilik memilih peringatan + shortage |
| Deduct di klien lalu sinkron belakangan | Rawan konflik dan duplikasi; server tetap pemilik kebenaran stok |
| Batch boleh negatif | Melanggar invariant; sulit dilacak dan membingungkan laporan |

## Konsekuensi

- Positif: stok dan laporan konsisten segera setelah transaksi; FEFO tepat; offline aman karena idempoten; audit trail lengkap.
- Negatif: transaksi penjualan lebih berat (banyak row batch/movement); replay offline bisa menemukan shortage baru; antrean offline butuh urutan dan penanganan konflik.
- Dipantau: lama respons `POST /sales`, frekuensi `SHORTAGE`, dan konflik saat sinkronisasi offline.
