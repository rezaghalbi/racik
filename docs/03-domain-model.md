# 03 — Domain model

> Status: **disepakati 2026-12-22** (revisi setelah brainstorm; pengganti hipotesis awal).
> Keputusan terkait: ADR-0002 (modular monolith), ADR-0003 (metode biaya), ADR-0004 (konsumsi stok saat transaksi), ADR-0005 (stack).
> Alur pengguna: `docs/09-ux-flows.md`. Kontrak API: `docs/04-api-contract.md`.

## Konteks

Racik memisahkan **apa yang distok** (bahan, dalam satuan dasar) dari **apa yang dijual** (menu/varian, dalam porsi). Jembatannya adalah resep; jembatan satuan beli ke satuan resep adalah konversi dengan faktor yield. Semua data milik satu **outlet** (tenant); kolom `outlet_id` ada di setiap tabel domain sejak awal.

## Entity overview

```mermaid
erDiagram
    OUTLET ||--o{ USER : has
    OUTLET ||--o{ CATEGORY : has
    OUTLET ||--o{ INGREDIENT : has
    OUTLET ||--o{ SALE : has
    OUTLET ||--o{ SHIFT : has
    CATEGORY ||--o{ MENU : groups
    MENU ||--|{ MENU_VARIANT : sold_as
    MENU ||--|| RECIPE : "base recipe"
    RECIPE ||--o{ RECIPE_ITEM : contains
    INGREDIENT ||--o{ RECIPE_ITEM : used_in
    MENU_VARIANT ||--o{ VARIANT_MODIFIER : modifies
    INGREDIENT ||--o{ VARIANT_MODIFIER : delta
    INGREDIENT ||--o{ UNIT_CONVERSION : converted_by
    INGREDIENT ||--o{ INGREDIENT_BATCH : stocked_as
    INGREDIENT ||--o{ STOCK_MOVEMENT : recorded_in
    PURCHASE ||--o{ PURCHASE_ITEM : contains
    INGREDIENT ||--o{ PURCHASE_ITEM : bought_as
    PURCHASE_ITEM ||--o| INGREDIENT_BATCH : creates
    INGREDIENT_BATCH ||--o{ STOCK_MOVEMENT : moved_by
    STOCK_OPNAME ||--o{ STOCK_OPNAME_ITEM : contains
    INGREDIENT ||--o{ STOCK_OPNAME_ITEM : counted
    SHIFT ||--o{ SALE : contains
    SALE ||--o{ SALE_ITEM : contains
    MENU_VARIANT ||--o{ SALE_ITEM : sold_as
    SALE ||--o{ PAYMENT : paid_by
```

| Entity | Field utama |
|---|---|
| **OUTLET** | id (UUIDv7), name, timezone (default `Asia/Jakarta`), qris_image_url?, bank_info?, created_at |
| **USER** | id, outlet_id, name, role (`OWNER`\|`CASHIER`), password_hash (owner), pin_hash (cashier), active, created_at |
| **CATEGORY** | id, outlet_id, name, sort_order |
| **MENU** | id, outlet_id, category_id, name, active, sort_order |
| **MENU_VARIANT** | id, menu_id, name (default `Reguler`), selling_price, sort_order, active |
| **RECIPE** | id, menu_id (unik), yield_portion (> 0) |
| **RECIPE_ITEM** | id, recipe_id, ingredient_id, quantity (satuan dasar, per batch resep) |
| **VARIANT_MODIFIER** | id, variant_id, ingredient_id, delta_quantity (satuan dasar, **per porsi**, boleh negatif) |
| **INGREDIENT** | id, outlet_id, name, base_unit (`g`\|`ml`\|`pcs`), yield_percent (0–100, default 100), current_avg_cost, current_stock, active |
| **UNIT_CONVERSION** | id, ingredient_id, unit_name, to_base_factor (> 0) |
| **PURCHASE** | id, outlet_id, purchased_at, note, total_amount, created_by |
| **PURCHASE_ITEM** | id, purchase_id, ingredient_id, unit_name, quantity, unit_price, conversion_factor, yield_percent, effective_quantity, expires_at?, batch_id |
| **INGREDIENT_BATCH** | id, outlet_id, ingredient_id, qty_received, qty_remaining, unit_cost, received_at, expires_at? |
| **STOCK_MOVEMENT** | id, outlet_id, ingredient_id, batch_id?, type, quantity (+/−), unit_cost, reference_type, reference_id, occurred_at, created_by |
| **STOCK_OPNAME** | id, outlet_id, performed_by, performed_at, note |
| **STOCK_OPNAME_ITEM** | id, opname_id, ingredient_id, system_qty, physical_qty, diff_qty |
| **SHIFT** | id, outlet_id, shift_number, cashier_id, opened_at, opening_cash, closed_at?, expected_cash?, counted_cash?, difference?, status (`OPEN`\|`CLOSED`) |
| **SALE** | id, outlet_id, shift_id, cashier_id, sold_at, subtotal, discount_amount, total_amount, total_cost, idempotency_key (unik), status (`COMPLETED`) |
| **SALE_ITEM** | id, sale_id, menu_id, variant_id, menu_name, variant_name, quantity, unit_price, discount_amount, unit_cost, line_total |
| **PAYMENT** | id, sale_id, method (`CASH`\|`QRIS_STATIC`\|`TRANSFER`), amount, cash_tendered?, change?, reference?, paid_at |

Catatan kolom:
- Semua uang & kuantitas: `NUMERIC(19,4)` (tanpa float).
- ID: UUID v7 (klien boleh membuat ID untuk antrean offline; `idempotency_key` mencegah duplikasi).
- Waktu: `TIMESTAMPTZ` UTC. Tanggal kedaluwarsa: `DATE`.
- `menu_name`/`variant_name` di `SALE_ITEM` adalah snapshot agar riwayat tidak berubah saat menu diedit.
- `unit_cost` di `SALE_ITEM` adalah snapshot HPP per porsi saat penjualan.

## Aturan domain (hasil keputusan)

### 1. Konversi satuan & yield

- Resep, stok, dan semua perhitungan memakai **satuan dasar** bahan (`g`, `ml`, `pcs`). Tidak ada konversi saat hitung HPP.
- Daftar `UNIT_CONVERSION` per bahan memetakan satuan beli/rumah tangga ke satuan dasar: `1 kg = 1000 g`, `1 dus = 12.000 ml`, `1 sdm = 15 g`.
- **Yield per bahan** (satu angka, 0–100%, default 100%). Yield diserap ke biaya saat pembelian (opsi A):
  - `effective_quantity = quantity × to_base_factor × yield_percent / 100`
  - `unit_cost_per_base = (quantity × unit_price) / effective_quantity`
  - Contoh: beli 2 kg @ Rp40.000, yield 80% → efektif 1.600 g, biaya Rp50/g.
- Trim/susut tidak dicatat sebagai waste movement; sudah tercakup di biaya per satuan efektif.

### 2. Resep, varian, dan HPP

- Setiap menu punya **satu resep dasar** dengan `yield_portion` (jumlah porsi yang dihasilkan; ≥ 1). Menu tanpa varian punya satu varian implisit `Reguler`.
- **Modifier varian** = daftar `(ingredient, delta_quantity)` per porsi. Delta boleh negatif (kurangi bahan) tetapi total akhir per bahan tidak boleh negatif:
  - `qty_final(ingredient, variant) = recipe_item.quantity / yield_portion + Σ modifier.delta`
  - Validasi: `qty_final ≥ 0` untuk semua bahan.
- **HPP per porsi**:
  - `HPP(variant) = Σ_ingredient (qty_final × current_avg_cost)`
  - `unit_cost` di `SALE_ITEM` = HPP varian saat transaksi (snapshot).
- Harga jual (`MENU_VARIANT.selling_price`) ditentukan pemilik; sistem **tidak** mengubahnya otomatis. Margin = `(selling_price − HPP) / selling_price`.
- HPP & margin hanya ditampilkan di detail menu/resep, bukan di daftar menu.

### 3. Moving weighted average (ADR-0003)

- `current_avg_cost` disimpan 4 desimal, **HALF_UP**.
- Berubah hanya saat **barang masuk** (pembelian, adjustment gain dengan stok positif):
  - `avg_baru = (current_stock × avg_lama + effective_quantity × unit_cost_per_base) / (current_stock + effective_quantity)`
  - Jika `current_stock ≤ 0`: `avg_baru = unit_cost_per_base` (kecuali ditentukan lain saat opname gain).
  - Jika hasil bagi punya > 4 desimal: bulatkan HALF_UP ke 4 desimal.
- Pengeluaran (penjualan, waste, opname loss) **tidak mengubah avg**.
- Setiap baris biaya dihitung `round4(qty × avg)`; total HPP dijumlah lalu dibulatkan 4 desimal.
- Tampilan uang: 2 desimal (HALF_UP).

### 4. Pembelian & batch

- Pembelian berisi satu atau lebih item; tiap item membuat **satu batch**:
  - `qty_received = qty_remaining = effective_quantity`
  - `unit_cost = unit_cost_per_base`
  - `expires_at` opsional (`NULL` = tanpa kedaluwarsa).
- Setelah batch dibuat, `current_avg_cost` dihitung ulang; `current_stock` bertambah.
- Bila ada **shortage** (`current_stock < 0`), batch baru dipakai lebih dulu untuk menutup shortage: batch `qty_remaining` dikurangi sebesar shortage, dicatat movement `SHORTAGE_SETTLEMENT` (qty negatif, terkait batch), shortage menjadi 0.

### 5. FEFO & konsumsi stok saat penjualan (ADR-0004)

- Saat `SALE` disimpan (satu transaksi DB):
  1. Untuk setiap `SALE_ITEM`, hitung kebutuhan bahan = `qty_final(ingredient, variant) × sale_item.quantity` (pakai avg saat itu untuk HPP snapshot).
  2. Alokasikan kebutuhan ke batch dengan `qty_remaining > 0` dan **tidak kedaluwarsa** (`expires_at IS NULL` atau `expires_at >= tanggal lokal outlet`), urut: `expires_at ASC NULLS LAST`, lalu `received_at ASC`, lalu `id ASC`.
  3. Kurangi `qty_remaining` tiap batch; catat `STOCK_MOVEMENT` tipe `SALE_CONSUMPTION` (qty negatif, per batch).
  4. Jika total batch tidak cukup: peringatkan kasir sebelum bayar (blokir hanya jika kasir belum konfirmasi), transaksi tetap disimpan; kelebihan kebutuhan dicatat sebagai `STOCK_MOVEMENT` tipe `SHORTAGE` (qty negatif, `batch_id` NULL, unit_cost = avg). **Batch tidak pernah negatif**; `current_stock` boleh negatif karena shortage.
- Batch kedaluwarsa dikeluarkan dari alokasi FEFO dan ditandai di daftar "perlu ditindak" untuk dicatat waste oleh pemilik (atau koreksi tanggal jika salah input).
- Semua movement immutable; koreksi = movement baru. (Void setelah bayar tidak ada di MVP.)

### 6. Waste & opname

- **Waste**: pemilik memilih batch + qty → kurangi `qty_remaining`, movement `WASTE` (negatif, unit_cost = avg saat itu); avg tidak berubah.
- **Opname per bahan** (bukan per batch):
  - `system_qty = current_stock`; `diff = physical_qty − system_qty`.
  - `diff < 0`: movement `ADJUSTMENT_LOSS` sebesar diff; kurangi batch FEFO (yang tidak kedaluwarsa dulu, lalu sisanya) hingga terpenuhi; jika kurang, sisanya menjadi `SHORTAGE` (tetap ≤ 0 stok).
  - `diff > 0`: buat batch penyesuaian (`qty = diff`, `unit_cost = current_avg_cost`; jika avg = 0 pemilik mengisi biaya per satuan; `expires_at` NULL), movement `ADJUSTMENT_GAIN` (positif); **avg tidak berubah**.
  - Opname tidak memperbarui avg secara langsung.

### 7. Penjualan, diskon, pembayaran, shift

- **Sale**: `subtotal = Σ(qty × unit_price)`; diskon item (`sale_item.discount_amount`, 0 ≤ diskon ≤ qty × unit_price); diskon transaksi (`sale.discount_amount`, 0 ≤ diskon ≤ subtotal − Σ diskon item); `total_amount = subtotal − Σ diskon item − diskon transaksi`. `total_cost = Σ(unit_cost × qty)`. Diskon tidak memengaruhi HPP.
- Diskon item/transaksi bisa persen atau nominal (disimpan sebagai nominal hasil hitung, 4 desimal; pembulatan HALF_UP).
- **Payment**: satu atau lebih baris (MVP: satu metode dominan). Tunai: `cash_tendered ≥ total_amount`, `change = cash_tendered − total_amount`. QRIS statis & transfer: `amount = total_amount`, `reference` opsional; kasir mengonfirmasi dana diterima.
- **Shift**: wajib dibuka sebelum transaksi; satu shift `OPEN` per kasir per outlet; `opening_cash ≥ 0`. `expected_cash = opening_cash + Σ(payment.amount + payment.change? no: Σ(cash_tendered − change))` untuk shift tsb. Saat tutup: `difference = counted_cash − expected_cash`. Transaksi ditolak jika shift tidak aktif.
- **Idempotensi**: `sale.idempotency_key` unik per outlet; kirim ulang transaksi yang sama mengembalikan hasil yang sama tanpa membuat data ganda (dipakai antrean offline).
- **Tanggal laporan** mengikuti timezone outlet (data disimpan UTC).

### 8. Laporan

- **Laba kotor harian per menu** (tanggal lokal outlet): pendapatan bersih = `Σ(unit_price × qty − diskon item) − porsi diskon transaksi`; HPP = `Σ unit_cost × qty`; laba kotor = pendapatan bersih − HPP. (Alokasi diskon transaksi proporsional terhadap subtotal item.)
- Penjualan harian: jumlah transaksi, omzet, per metode bayar.
- Riwayat shift: expected vs counted vs selisih per kasir.
- Selisih stok: waste, shortage, adjustment loss/gain per periode.

## State transitions

```mermaid
stateDiagram-v2
    [*] --> Received : pembelian
    Received --> Available : batch aktif
    Available --> Available : konsumsi sebagian (FEFO)
    Available --> Consumed : qty_remaining = 0
    Available --> Expired : lewat expires_at
    Available --> Wasted : waste dicatat
    Expired --> Wasted : waste dicatat
    Consumed --> [*]
    Wasted --> [*]
```

```mermaid
stateDiagram-v2
    [*] --> Open : buka shift (modal awal)
    Open --> Open : transaksi
    Open --> Closed : tutup shift (input uang fisik)
    Closed --> [*]
```

## Invariants

1. `STOCK_MOVEMENT` immutable; koreksi selalu movement baru.
2. `INGREDIENT_BATCH.qty_remaining` **tidak pernah negatif**.
3. `current_stock` = Σ `qty_remaining` batch + shortage_balance (shortage_balance ≤ 0). `current_stock` boleh negatif hanya karena shortage; setelah pembelian baru, shortage diselesaikan dan invariant kembali `Σ qty_remaining = current_stock`.
4. Uang, biaya, kuantitas memakai desimal skala eksplisit; dilarang float.
5. `SALE` + `SALE_ITEM` + `PAYMENT` + pengurangan batch + `STOCK_MOVEMENT` ditulis dalam **satu transaksi database**.
6. `SALE_ITEM.unit_cost` dan `total_cost` adalah snapshot; tidak berubah oleh perubahan harga bahan di kemudian hari.
7. Setiap perubahan stok punya satu baris `STOCK_MOVEMENT` dengan referensi sumber.
8. Semua query/command dibatasi `outlet_id` pengguna yang login.
