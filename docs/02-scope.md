# 02 — Scope

> Status: **disepakati 2026-12-22 (revised)** — discovery ditunda; scope ini direvisi setelah review bareng build pertama.
> Alur & UX: `docs/09-ux-flows.md`. Keputusan teknis: `docs/05-adr/`.

## Problem statement

Small F&B businesses run on retail-shaped POS tools. Those tools track stock as sellable items, so they cannot answer:

- What does one plate actually cost today?
- Which ingredient batch must be used first?
- How much margin did today's menu make?

Additionally, existing POS apps (riset Nov & Des 2026) leave cashiers with long flows, separate backoffice apps, expensive add-ons, unreliable stock, and training burden. Racik's wedge is **a solid, fast, single-app cashier** with HPP/FEFO costing built in.

## Target user

| Attribute | Value |
|---|---|
| Business type | Café, warung, small kitchen, catering |
| Daily transactions | 30–300 |
| Outlets | 1 (tenant = outlet) |
| Current tools | Notebook, spreadsheet, or retail POS |
| Technical skill | Low — phone/tablet-first usage |
| Devices | Android tablet & phone (Chrome); owner may use laptop browser |

## In scope (MVP)

**Produk & UX**
- Satu aplikasi role-based (kasir, pemilik); PWA Android-first, Capacitor-ready.
- Layar kasir satu tampilan, target ≤ 3 tap untuk transaksi tunai 1 item.
- Varian menu (resep dasar + modifier varian), kategori menu.
- Diskon per item dan per transaksi (persen/nominal).
- Shift wajib (modal awal boleh 0) + tutup shift dengan selisih kas.
- Metode pembayaran extensible: Tunai, QRIS statis manual, Transfer manual.
- Antrean offline untuk transaksi (simpan lokal, sinkron otomatis).
- Auto-print struk + cetak ulang; adapter cetak (LAN ESC/POS, RawBT, Capacitor Bluetooth SPP).
- Onboarding in-app 3 langkah; mode latihan kasir baru.

**Domain & data**
- Bahan dengan satuan dasar (`g`/`ml`/`pcs`), daftar konversi satuan, yield per bahan.
- Resep per menu (dasar) + `yield_portion` + modifier per varian.
- Pembelian → batch dengan harga & kedaluwarsa; stok per batch; waste; opname sederhana per bahan.
- Batch tracking dengan expiry, FEFO; batch kedaluwarsa dikeluarkan dari FEFO.
- Stok kurang saat jualan: peringatkan + izinkan + catat `shortage`.
- Pengurangan stok otomatis saat penjualan (sinkron, atomik).
- HPP **moving weighted average** + snapshot biaya di item penjualan; HPP & margin hanya di detail resep/menu.
- Laporan laba kotor harian per menu; penjualan harian; riwayat shift; selisih stok.
- Dua peran: kasir (PIN), pemilik (password); shared DB dengan `outlet_id` sejak awal.
- Timezone outlet default `Asia/Jakarta`, bisa diubah.

## Out of scope (deliberately)

| Excluded | Why |
|---|---|
| Multi-outlet per bisnis | Satu outlet per tenant; tenancy sudah disiapkan lewat `outlet_id` |
| Full offline-first (master data & laporan penuh offline) | MVP hanya antrean transaksi offline |
| Void/refund setelah pembayaran | Koreksi hanya sebelum bayar; refund ditinjau setelah MVP |
| Park/hold order, tipe pesanan, meja | Bukan kebutuhan awal; fokus kecepatan transaksi |
| Integrasi payment gateway / QRIS dinamis | Catat manual dulu; arsitektur menyiapkan adapter |
| Printer / payment terminal integration pihak ketiga | Hardware-specific, bukan pembeda; adapter cetak dasar disiapkan |
| Loyalty, promosi, table management | Retail features, not the wedge |
| Payroll, full accounting | Different product |
| iOS | Fokus Android tablet/phone di MVP |
| App store release | Capacitor menyusul saat Bluetooth SPP dibutuhkan |

## Prinsip non-fungsional

| Requirement | Target |
|---|---|
| API latency (p95) | < 200 ms untuk list endpoint pada 100k baris |
| Availability | 99.5% bulanan |
| Recovery point | Backup harian, maks 24 jam kehilangan data |
| Deploy | Zero-downtime untuk perubahan skema kompatibel |
| Money precision | `NUMERIC(19,4)` / `decimal.js`; simpan 4 desimal HALF_UP, tampil 2 desimal |
| Transaksi kasir | Simpan sale + payment + potong stok FEFO + snapshot HPP dalam **satu transaksi DB** |
| Offline | Transaksi tetap tercatat saat offline; sinkron idempoten saat online |
| Kecepatan layar kasir | Target ≤ 3 tap untuk 1 item tunai; layar kasir satu tampilan tanpa tab |

## Keputusan yang sudah diambil

| Pertanyaan lama | Keputusan |
|---|---|
| Metode biaya | Moving weighted average (ADR-0003) |
| Batch/expiry untuk dry goods? | Semua bahan bisa punya batch; `expires_at` opsional (NULL = tanpa kedaluwarsa, FEFO paling akhir) |
| Dua tap di jam sibuk? | Ya — satu layar, target ≤ 3 tap; diuji dengan kasir nyata saat review |
| Harga bulanan | **Belum dikunci** (riset: pembanding Rp36–58rb/bln dan Rp111–249rb/bln) |
| Sumber konsumsi stok | Sinkron saat transaksi, FEFO (ADR-0004) |
| Frontend | Satu PWA React/Vite, role-based, Capacitor-ready (ADR-0005) |
| Multi-tenant | Shared DB + `outlet_id` sejak awal |
| Offline | Antrean transaksi offline (bukan full offline) |

## Open questions

- [ ] Berapa harga jual per bulan dan model paket?
- [ ] Target deploy & batas biaya bulanan (ditunda)
- [ ] Mekanisme token auth detail (opaque token vs session) sebelum slice auth
- [ ] Konfirmasi lewat wawancara setelah build pertama (discovery ditunda)

## Definition of done for MVP

- [ ] Discovery documented (menyusul setelah review bareng)
- [x] Domain model dan state transitions terdokumentasi
- [ ] Costing engine covered by unit tests, including rounding cases
- [ ] Deployed with CI/CD, Terraform, and a runbook
- [ ] One real outlet using it, even if only for a week
