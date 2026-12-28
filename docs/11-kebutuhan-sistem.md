# 11 — Kebutuhan Sistem Racik

> Status: ringkasan kebutuhan lengkap MVP (disusun 2026-12-22 dari `docs/02-scope.md`, `03-domain-model.md`, `04-api-contract.md`, `09-ux-flows.md`, `10-ui-brief.md`, ADR-0002..0005).
> Dokumen ini acuan tunggal untuk membangun, menguji, dan mereview Racik. Jika ada konflik, dokumen sumber di atas yang mengikat.

## 1. Ringkasan produk

Racik adalah **POS F&B dengan costing engine berbasis resep** untuk warung/kafe kecil di Indonesia (30–300 transaksi/hari, satu outlet per bisnis). Pembeda:

- HPP per menu/varian dihitung otomatis (moving weighted average + resep + yield).
- Batch dan kedaluwarsa bahan (FEFO) + waste/opname.
- Aplikasi kasir **satu layar, satset (≤ 3 tap), satu aplikasi role-based** (kasir + pemilik), Android-first PWA, dengan antrean transaksi offline.
- Harga sederhana tanpa add-on untuk fitur inti (pembeda dari Kasir Pintar/Majoo/Moka/Qasir).

Dokumen pendukung: riset pasar `docs/riset/2026-11-riset-pasar.md`; riset UX kompetitor `docs/riset/2026-12-kompetitor-ux.md`.

## 2. Ruang lingkup MVP

### Termasuk

- Satu aplikasi role-based: **kasir** dan **pemilik** (pemilik bisa buka dari HP atau browser laptop).
- PWA Android-first (tablet & HP), dapat di-install; Capacitor-ready untuk cetak Bluetooth SPP.
- Bahan, satuan dasar, konversi satuan, yield per bahan.
- Menu, kategori, varian (resep dasar + modifier varian), `yield_portion`, HPP & margin.
- Pembelian → batch (harga + kedaluwarsa opsional), moving weighted average.
- FEFO, waste, opname sederhana per bahan, shortage.
- Penjualan + pembayaran extensible (Tunai, QRIS statis, Transfer manual), diskon per item & transaksi.
- Shift wajib (modal awal boleh 0) + tutup shift & selisih kas.
- Antrean transaksi offline (IndexedDB) + sinkron idempoten.
- Auto-print struk thermal 58mm + cetak ulang; adapter cetak berlapis.
- Laporan: laba kotor harian per menu, penjualan harian, riwayat shift, selisih stok.
- Onboarding 3 langkah, mode latihan kasir baru, kategori menu.

### Tidak termasuk (MVP)

- Multi-outlet per bisnis (satu outlet per tenant; `outlet_id` tetap disiapkan).
- Full offline-first (master data & laporan penuh offline).
- Void/refund setelah pembayaran (koreksi hanya sebelum bayar).
- Park/hold order, tipe pesanan, manajemen meja.
- Integrasi payment gateway/QRIS dinamis (menyusul sebagai adapter).
- Loyalty/promosi, payroll, akuntansi penuh.
- iOS dan rilis app store.
- Pajak, service charge, tip (belum masuk scope; keputusan terbuka bila dibutuhkan).

## 3. Aktor & peran

| Peran | Cara login | Hak akses |
|---|---|---|
| **Pemilik** | email/HP + password | Semua: kasir + mode **Kelola** (menu/resep, bahan, stok, laporan, staf, pengaturan) |
| **Kasir** | pilih nama kasir + PIN | Layar kasir: buka/tutup shift, transaksi, cetak struk, riwayat transaksi sendiri |

- Satu aplikasi; perangkat kasir bisa dikunci di mode kasir; masuk mode pemilik butuh PIN pemilik.
- Perangkat yang sudah login diingat (token disimpan aman); logout manual tersedia.
- Percobaan PIN salah dibatasi (5× → tunggu 1 menit).
- Token: opaque bearer acak, disimpan hash di DB, dapat dicabut (detail final sebelum slice auth).

## 4. Arsitektur & stack

| Bagian | Pilihan |
|---|---|
| Bahasa | TypeScript (satu bahasa API + UI + wrapper Android) |
| Runtime / PM | Node 24 LTS, pnpm workspace |
| Backend | NestJS modular monolith: modul `catalog`, `recipe`, `sales`, `reporting` (dependensi satu arah `sales → recipe → catalog`; `reporting` membaca semua) |
| Database | PostgreSQL 17, Drizzle ORM, migrasi SQL forward-only (`drizzle/NNNN_*.sql`) |
| Uang/kuantitas | `decimal.js`, kolom `NUMERIC(19,4)`, tanpa float |
| Frontend | React + Vite PWA + Tailwind (Capacitor-ready), Android-first |
| Test | Vitest (unit), Supertest (API), Playwright (E2E), Postgres asli di CI |
| Deploy | 1 layanan (API menyajikan aset statis PWA) + Postgres; target ditunda |
| CI | GitHub Actions (typecheck, test, build); verifikasi cloud-only |

Referensi: ADR-0002 (modular monolith), ADR-0005 (stack).

## 5. Kebutuhan fungsional

### 5.1 Akun, auth, onboarding
- **F-AUTH-01** Pemilik mendaftar: nama outlet, timezone (default `Asia/Jakarta`), nama, email/HP, password.
- **F-AUTH-02** Pemilik membuat/menonaktifkan kasir dan mereset PIN.
- **F-AUTH-03** Kasir login dengan nama + PIN; pemilik login dengan email/HP + password.
- **F-AUTH-04** Token bearer untuk semua endpoint kecuali login; semua query dibatasi `outlet_id` token.
- **F-AUTH-05** Perangkat diingat agar mode kasir langsung terbuka; logout mencabut token.
- **F-AUTH-06** Mode pemilik dari perangkat kasir dilindungi PIN pemilik.
- **F-ONB-01** Onboarding in-app 3 langkah (buat outlet/akun → menu pertama → opsional bahan/resep/printer), bisa dilewati.
- **F-ONB-02** Checklist di **Kelola** menunjukkan langkah yang belum selesai.
- **F-ONB-03** Mode latihan untuk kasir baru (transaksi tidak memotong stok/mengubah laporan; tidak masuk shift).

### 5.2 Katalog bahan & stok
- **F-CAT-01** CRUD kategori (nama, urutan).
- **F-CAT-02** CRUD bahan: nama, satuan dasar (`g`/`ml`/`pcs`), `yield_percent` (0–100, default 100), aktif.
- **F-CAT-03** Daftar konversi per bahan: nama satuan, `to_base_factor` (`1 kg = 1000 g`, `1 dus = 12.000 ml`, `1 sdm = 15 g`).
- **F-CAT-04** Daftar bahan menampilkan `current_stock` dan `current_avg_cost`.
- **F-CAT-05** Semua stok, resep, dan biaya memakai satuan dasar; tidak ada konversi saat hitung HPP.
- **F-STK-01** Pembelian: satu atau lebih item (bahan, satuan, qty, harga, `expires_at` opsional) → membuat batch + movement `PURCHASE_IN` + update avg.
- **F-STK-02** Rumus pembelian:
  - `effective_quantity = quantity × to_base_factor × yield_percent / 100`
  - `unit_cost_per_base = (quantity × unit_price) / effective_quantity`
  - Batch: `qty_received = qty_remaining = effective_quantity`, `unit_cost = unit_cost_per_base`.
- **F-STK-03** Avg baru: `(current_stock × avg_lama + effective_quantity × unit_cost_per_base) / (current_stock + effective_quantity)`; jika `current_stock ≤ 0` → avg = `unit_cost_per_base`; dibulatkan HALF_UP 4 desimal.
- **F-STK-04** Jika ada shortage (stok negatif), pembelian baru menutup shortage lebih dulu (`SHORTAGE_SETTLEMENT`), sisa masuk batch.
- **F-STK-05** Daftar batch per bahan: sisa, harga batch, diterima, kedaluwarsa; batch kedaluwarsa ditandai "perlu ditindak".
- **F-STK-06** Waste: pemilik memilih batch + qty → `qty_remaining` berkurang, movement `WASTE` (qty negatif, `unit_cost` = avg saat itu), avg tidak berubah.
- **F-STK-07** Opname per bahan: input `physical_qty` → `diff = physical − system`.
  - `diff < 0`: movement `ADJUSTMENT_LOSS`; kurangi batch FEFO (tidak kedaluwarsa dulu) hingga terpenuhi; sisanya `SHORTAGE`.
  - `diff > 0`: buat batch penyesuaian (`qty = diff`, `unit_cost = current_avg_cost`, `expires_at = NULL`) + movement `ADJUSTMENT_GAIN`; avg tidak berubah. Jika avg = 0, pemilik wajib input biaya per satuan.
- **F-STK-08** Batch kedaluwarsa tidak dialokasikan ke penjualan; ditandai untuk waste/koreksi tanggal.

### 5.3 Resep, menu, varian, HPP
- **F-RCP-01** Kategori menu + menu (nama, kategori, aktif, urutan); daftar menu tidak menampilkan HPP.
- **F-RCP-02** Setiap menu punya satu **resep dasar** (`yield_portion ≥ 1`) berisi item bahan + qty dalam satuan dasar.
- **F-RCP-03** Setiap menu punya ≥ 1 varian (default `Reguler`) dengan nama, harga jual, urutan, aktif. Menu tanpa varian memakai varian implisit `Reguler`.
- **F-RCP-04** Modifier varian: daftar `(ingredient, delta_quantity)` per porsi; delta boleh negatif; validasi total akhir per bahan ≥ 0:
  - `qty_final(ingredient, variant) = recipe_item.quantity / yield_portion + Σ modifier.delta`
- **F-RCP-05** `HPP(variant) = Σ_ingredient (qty_final × current_avg_cost)` (4 desimal HALF_UP).
- **F-RCP-06** `margin = (selling_price − HPP) / selling_price`; HPP & margin hanya di detail menu/resep.
- **F-RCP-07** Harga jual ditentukan pemilik; sistem tidak mengubahnya otomatis.
- **F-RCP-08** Salin resep dari varian/menu lain (mempercepat input).

### 5.4 Penjualan & kasir
- **F-SAL-01** Layar kasir satu tampilan: top bar (nama outlet, status Online/Offline, antrean sinkron, lock/akun), pencarian, chip kategori, grid menu besar, keranjang bawah selalu terlihat (jumlah item, total, tombol **Bayar**).
- **F-SAL-02** Tap menu tanpa varian → +1 item; menu bervarian → sheet pilihan varian → tap → +1.
- **F-SAL-03** Keranjang: ubah qty, hapus item, diskon item, catatan item.
- **F-SAL-04** Target ≤ 3 tap untuk 1 item tunai (tap item → Bayar → Uang Pas → Selesai); tanpa pindah tab/layar untuk aksi harian.
- **F-SAL-05** Diskon item: persen atau nominal, 0 ≤ diskon ≤ `qty × unit_price`; diskon transaksi: persen atau nominal, 0 ≤ diskon ≤ `subtotal − Σ diskon item`.
- **F-SAL-06** `total_amount = subtotal − Σ diskon item − diskon transaksi`; `total_cost = Σ(unit_cost × qty)`; diskon tidak memengaruhi HPP.
- **F-SAL-07** Pembayaran: Tunai (`cash_tendered ≥ total_amount`, `change = cash_tendered − total_amount`, tombol nominal cepat: Uang Pas, 20rb, 50rb, 100rb), QRIS statis (gambar QRIS outlet ditampilkan, kasir konfirmasi dana diterima), Transfer manual (info rekening, kasir konfirmasi). Satu metode per transaksi di MVP; skema mendukung banyak `Payment`.
- **F-SAL-08** Saat disimpan (`POST /sales`): hitung kebutuhan bahan semua item; alokasikan batch FEFO; kurangi qty; tulis sale + sale item + payment + movements + snapshot HPP dalam **satu transaksi DB**.
- **F-SAL-09** FEFO: batch `qty_remaining > 0` dan tidak kedaluwarsa, urut `expires_at ASC NULLS LAST`, `received_at ASC`, `id ASC`.
- **F-SAL-10** Jika stok kurang: kasir diberi peringatan dan boleh konfirmasi; batch dipotong sampai 0; kekurangan dicatat movement `SHORTAGE` (batch NULL, qty negatif, `unit_cost` = avg). Batch tidak pernah negatif.
- **F-SAL-11** `SALE_ITEM` menyimpan snapshot nama menu, nama varian, harga, diskon, `unit_cost`, `line_total`.
- **F-SAL-12** Koreksi hanya sebelum bayar; tidak ada void/refund setelah bayar di MVP; tidak ada park order/tipe pesanan/meja.
- **F-SAL-13** Idempotensi: `idempotency_key` unik per outlet; kirim ulang mengembalikan hasil sama tanpa duplikasi.
- **F-SAL-14** Setelah selesai: struk cetak otomatis bila printer aktif; keranjang kosong dan siap transaksi berikutnya.

### 5.5 Shift
- **F-SHF-01** Wajib buka shift sebelum transaksi; satu shift `OPEN` per kasir per outlet; `opening_cash ≥ 0` (boleh 0).
- **F-SHF-02** Semua penjualan terikat `shift_id` aktif.
- **F-SHF-03** Tutup shift: ringkasan total per metode + jumlah transaksi; `expected_cash = opening_cash + Σ(cash_tendered − change)`; input `counted_cash`; `difference = counted_cash − expected_cash`; shift `CLOSED`.
- **F-SHF-04** Riwayat shift & selisih dapat dilihat pemilik; opsional cetak ringkasan.

### 5.6 Offline & sinkronisasi
- **F-OFF-01** Cache lokal (IndexedDB): katalog menu/varian/harga/kategori, metode bayar, data shift aktif.
- **F-OFF-02** Saat offline: transaksi disimpan lokal dengan `Idempotency-Key` (UUID v7), struk tercetak lokal, badge "menunggu sinkron".
- **F-OFF-03** Saat online: antrean dikirim berurutan ke endpoint penjualan; server memproses idempoten.
- **F-OFF-04** Jika sinkron menemukan stok kurang → transaksi tetap tercatat, selisih dicatat `SHORTAGE`, pemilik ditandai.
- **F-OFF-05** Bukan full offline-first: master data & laporan tidak bisa diedit saat offline.

### 5.7 Cetak struk
- **F-PRN-01** Auto-print default aktif bila printer tersambung; dapat dimatikan di pengaturan; cetak ulang dari riwayat transaksi.
- **F-PRN-02** Adapter cetak berlapis: LAN ESC/POS → RawBT (Android) → Capacitor Bluetooth SPP → dialog print browser.
- **F-PRN-03** Format struk 58mm: nama outlet, waktu lokal, nomor transaksi, item (nama, varian, qty, harga), diskon, total, metode & tunai/kembalian, terima kasih.
- **F-PRN-04** Tes cetak di pengaturan printer.

### 5.8 Mode pemilik (Kelola)
- **F-OWN-01** Kategori & menu: daftar, buat, ubah, nonaktifkan, urutkan.
- **F-OWN-02** Detail menu: resep, `yield_portion`, varian, modifier, HPP & margin.
- **F-OWN-03** Bahan: daftar + stok + avg, konversi, yield, aktif.
- **F-OWN-04** Pembelian, waste, opname.
- **F-OWN-05** Laporan: laba kotor harian per menu, penjualan harian, riwayat shift, selisih stok.
- **F-OWN-06** Staf: buat/nonaktifkan kasir, reset PIN.
- **F-OWN-07** Pengaturan: nama outlet, timezone, gambar QRIS statis, rekening transfer, printer default, auto-print, changelog in-app.

### 5.9 Laporan
- **F-RPT-01** Laba kotor harian per menu (tanggal lokal outlet):
  - pendapatan bersih = `Σ(unit_price × qty − diskon item) − porsi diskon transaksi`
  - alokasi diskon transaksi proporsional terhadap subtotal item
  - HPP = `Σ(unit_cost × qty)`; laba kotor = pendapatan bersih − HPP
- **F-RPT-02** Penjualan harian: jumlah transaksi, omzet, per metode bayar.
- **F-RPT-03** Riwayat shift: expected vs counted vs selisih per kasir.
- **F-RPT-04** Selisih stok: waste, shortage, adjustment loss/gain per periode.
- **F-RPT-05** Waktu disimpan UTC; pengelompokan hari memakai timezone outlet (default `Asia/Jakarta`, bisa diubah).

## 6. Aturan perhitungan & pembulatan (ringkas)

| Aturan | Ketentuan |
|---|---|
| Uang & kuantitas | `NUMERIC(19,4)` / `decimal.js`; dilarang float |
| Pembulatan simpan | HALF_UP 4 desimal pada avg setelah pembelian dan pada hasil `qty × avg`; total BOM dijumlah lalu dibulatkan 4 desimal |
| Tampilan uang | 2 desimal HALF_UP (`Rp5.500,01`) |
| Yield | per bahan (0–100%, default 100%), diserap ke biaya pembelian; trim tidak dicatat waste terpisah |
| Moving average | berubah saat barang masuk berharga beda; pengeluaran tidak mengubah avg |
| HPP | `Σ(qty_final × avg)`, `qty_final = resep ÷ yield_portion + modifier` |
| Snapshot | `sale_item.unit_cost`, `total_cost`, nama menu/varian, harga disimpan saat transaksi |
| FEFO | `expires_at ASC NULLS LAST`, `received_at ASC`, `id ASC`; batch kedaluwarsa dikecualikan |
| Shortage | stok boleh negatif via movement `SHORTAGE`; batch tidak pernah negatif |
| Opname | per bahan; loss potong batch FEFO; gain batch baru di avg (input biaya bila avg 0); avg tidak berubah |
| Diskon | item & transaksi (persen/nominal), dibatasi; tidak mengubah HPP |
| Shift | `expected_cash = opening_cash + Σ(cash_tendered − change)`, `difference = counted − expected` |
| Laporan | hari mengikuti timezone outlet; diskon transaksi dialokasikan proporsional ke item |

## 7. Model data ringkas

Entity utama (detail lengkap di `docs/03-domain-model.md`): `OUTLET`, `USER`, `CATEGORY`, `MENU`, `MENU_VARIANT`, `RECIPE`, `RECIPE_ITEM`, `VARIANT_MODIFIER`, `INGREDIENT`, `UNIT_CONVERSION`, `PURCHASE`, `PURCHASE_ITEM`, `INGREDIENT_BATCH`, `STOCK_MOVEMENT`, `STOCK_OPNAME`, `STOCK_OPNAME_ITEM`, `SHIFT`, `SALE`, `SALE_ITEM`, `PAYMENT`.

Invariants:
1. `STOCK_MOVEMENT` immutable; koreksi = movement baru.
2. `INGREDIENT_BATCH.qty_remaining` tidak pernah negatif.
3. `current_stock = Σ qty_remaining batch + shortage_balance (≤ 0)`; stok negatif hanya karena shortage.
4. Uang/biaya/kuantitas desimal skala eksplisit.
5. Sale + sale item + payment + potong batch + movement ditulis satu transaksi DB.
6. `SALE_ITEM.unit_cost` & `SALE.total_cost` snapshot.
7. Setiap perubahan stok punya satu `STOCK_MOVEMENT` dengan referensi sumber.
8. Semua query dibatasi `outlet_id` pengguna.

## 8. API ringkas (`/api/v1`)

- **Auth**: `POST /auth/login`, `POST /auth/cashier-login`, `POST /auth/logout`, `GET /me`.
- **Katalog**: CRUD `/categories`, `/ingredients` (+ konversi), `GET /ingredients/{id}/batches`, `POST /purchases`, `POST /waste`, `POST /stock-opname`.
- **Menu/resep**: CRUD `/menus`, `PUT /menus/{id}/recipes`, `POST /menus/{id}/variants`, `PATCH/DELETE /variants/{id}`, `GET /catalog/sync`.
- **Shift**: `POST /shifts`, `GET /shifts/active`, `POST /shifts/{id}/close`, `GET /shifts`.
- **Penjualan**: `POST /sales` (online & replay offline), `GET /sales`, `GET /sales/{id}`.
- **Laporan**: `GET /reports/gross-profit?date=`, `GET /reports/sales-daily?date=`, `GET /reports/stock-adjustments?from=&to=`.
- **Utilitas**: `GET /health`, `GET /info`.

Konvensi: `snake_case` query params, `camelCase` payload, ID UUID v7, waktu ISO-8601 UTC, uang string desimal 4 digit, `Idempotency-Key` wajib untuk mutasi stok/penjualan/pembayaran/shift/opname/pembelian, error `{ code, message, details, traceId }`. Detail: `docs/04-api-contract.md`.

## 9. Kebutuhan UX & tampilan

- **Satu aplikasi role-based**; tanpa backoffice/aplikasi terpisah untuk pengaturan. Mode pemilik di aplikasi yang sama via PIN.
- Layar kasir satu tampilan tanpa tab; tombol besar (touch target ≥ 48dp); label bahasa Indonesia; harga Rupiah.
- Desain visual "Krem Hangat": kanvas `#F7F2EA`, kartu `#FFFFFF`, teks `#241C16`, aksen terakota `#C4471A`, positif `#1F7A5A`, warning `#9A5B00`, danger `#C0392B`; font Bricolage Grotesque (judul) + Plus Jakarta Sans (body/angka); kartu radius 20px, tombol 14–16px, sheet 28px. Detail: `docs/10-ui-brief.md`.
- Density: tablet 10" landscape grid menu 4 kolom, bar keranjang 88px; HP grid 2 kolom, sheet 80–88% tinggi.
- Layar/screen minimum: login pemilik, pilih kasir + PIN, layar kasir, sheet varian, sheet bayar, buka shift, tutup shift, Kelola (menu list, detail menu/resep, bahan, pembelian, stok/batch/waste/opname, laporan, staf, pengaturan).
- Status offline/sinkron selalu terlihat di top bar.
- Error ramah pengguna; tidak ada stack trace; pemulihan mudah (hapus item sebelum bayar).

## 10. Kebutuhan non-fungsional

| Kategori | Kebutuhan |
|---|---|
| Performa | p95 API < 200 ms untuk list endpoint pada 100k baris; layar kasir responsif di HP Android murah; bundle PWA ringan |
| Ketersediaan | 99.5% bulanan; health check `/api/v1/health` |
| Backup/RPO | Backup harian, maks 24 jam kehilangan data |
| Deploy | Zero-downtime untuk perubahan skema kompatibel; migrasi forward-only |
| Integritas data | Transaksi ACID untuk penjualan; movement immutable; idempotensi sale; snapshot biaya |
| Keamanan | Password/PIN/token di-hash; rate limit PIN; otorisasi role-based; validasi input; HTTPS; rahasia tidak di repo; isolasi `outlet_id` |
| Privasi | Data outlet tidak boleh lintas tenant; akses API dibatasi token outlet |
| Kompatibilitas | Android Chrome (tablet & HP) utama; PWA installable; tanpa iOS di MVP |
| Cetak | Adapter LAN/RawBT/Capacitor; struk 58mm; auto-print default; reprint |
| Waktu | UTC di DB; timezone outlet untuk laporan/tanggal kedaluwarsa |
| Observability | Structured log, health probe, traceId di error |
| Aksesibilitas | Kontras teks cukup, touch target ≥ 48dp, label jelas, ikon garis 2px disertai teks |
| Cloud-first | Tidak ada build/test/Docker di mesin lokal; verifikasi via CI/Codespaces |
| Ketergantungan | Tidak menambah dependency tanpa persetujuan pemilik |

## 11. Kriteria penerimaan MVP

- [ ] CI hijau: typecheck, unit test (konversi, yield, HPP, pembulatan, moving average), integration test (penjualan atomik + FEFO + shortage), E2E alur kasir.
- [ ] Layar kasir ≤ 3 tap untuk 1 item tunai, diuji di tablet/HP Android.
- [ ] Dua peran berfungsi: kasir PIN, pemilik password; mode pemilik butuh PIN; isolasi `outlet_id` teruji.
- [ ] Varian + modifier, diskon item/transaksi, shift buka/tutup selisih, pembayaran Tunai/QRIS statis/Transfer berfungsi.
- [ ] Offline queue: transaksi saat offline tersimpan, tersinkron saat online tanpa duplikasi, shortage tercatat.
- [ ] Cetak struk via adapter (minimal satu jalur nyata) + reprint.
- [ ] Laporan laba kotor harian per menu cocok dengan perhitungan manual (termasuk alokasi diskon & pembulatan).
- [ ] HPP tidak tampil di daftar menu, hanya di detail resep/menu.
- [ ] Onboarding 3 langkah bisa dilewati; mode latihan tidak memengaruhi stok/laporan.
- [ ] Satu outlet nyata memakai minimal satu minggu; runbook deploy/rollback ada.

## 12. Pertanyaan terbuka

- Mekanisme token auth final (opaque token vs session) sebelum slice auth.
- Target deploy & batas biaya bulanan (ditunda).
- Harga jual & model paket (belum dikunci).
- Pajak/service charge/tip tidak masuk scope awal — konfirmasi bila diperlukan.
- Batas antrean offline & perilaku bila perangkat/akun logout saat ada antrean (belum ditentukan).
- Discovery/wawancara pelaku F&B ditunda sampai review bareng build pertama.

## 13. Referensi

- `docs/02-scope.md` — scope & non-goals
- `docs/03-domain-model.md` — entity, aturan, invariant
- `docs/04-api-contract.md` — endpoint & konvensi
- `docs/09-ux-flows.md` — alur & layar
- `docs/10-ui-brief.md` — arah visual & prompt mockup
- `docs/05-adr/0002-modular-monolith.md`, `0003-moving-weighted-average.md`, `0004-stock-consumption-at-sale.md`, `0005-typescript-fullstack.md`
- `docs/riset/2026-11-riset-pasar.md`, `docs/riset/2026-12-kompetitor-ux.md`
- `docs/07-plan.md`, `docs/08-status.md`
