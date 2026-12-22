# 04 — API contract

> Status: diperbarui 2026-12-22 (desain lengkap; belum ada implementasi domain).
> Alur: `docs/09-ux-flows.md`. Domain: `docs/03-domain-model.md`.

## Conventions

| Topic | Decision |
|---|---|
| Base path | `/api/v1` |
| Content type | `application/json` |
| Naming | `snake_case` di query params, `camelCase` di payload JSON |
| IDs | UUID v7 (string) |
| Timestamps | ISO-8601 UTC (`2026-10-28T07:15:00Z`) |
| Dates | `YYYY-MM-DD` (kedaluwarsa; ditafsirkan di timezone outlet) |
| Money | string desimal 4 digit (`"12500.0000"`), tidak pernah float |
| Quantities | string desimal 4 digit (`"150.0000"`) |
| Pagination | `?page=0&size=20`, response `{ content, page, size, totalElements }` |
| Idempotency | `Idempotency-Key` header **wajib** untuk endpoint mutasi stok/penjualan/pembayaran/shift/opname/pembelian |
| Auth | `Authorization: Bearer <token>` (mekanisme token final sebelum slice auth; usulan: opaque token acak, disimpan hash di DB, bisa dicabut) |
| Tenancy | Token menentukan `outlet_id`; semua query dibatasi outlet tersebut |

## Error format

```json
{
  "code": "INGREDIENT_NOT_FOUND",
  "message": "Ingredient does not exist",
  "details": [{ "field": "ingredientId", "reason": "unknown" }],
  "traceId": "b3f1c2..."
}
```

Rules:
- `code` stabil dan machine-readable; `message` untuk manusia dan boleh berubah.
- 4xx untuk error klien, 5xx untuk error server; tidak pernah 200 dengan body error.
- `traceId` selalu ada.
- Error domain memakai kode spesifik, mis. `SHIFT_NOT_OPEN`, `STOCK_SHORTAGE`, `EXPIRED_BATCH`, `DUPLICATE_IDEMPOTENCY_KEY`, `INVALID_PIN`, `FORBIDDEN_ROLE`.

## Endpoints (rencana MVP)

### Auth & akun
| Method | Path | Status | Catatan |
|---|---|---|---|
| POST | `/api/v1/auth/login` | planned | pemilik: identifier (email/HP) + password → token |
| POST | `/api/v1/auth/cashier-login` | planned | outlet + nama kasir (atau `cashierId`) + PIN → token |
| POST | `/api/v1/auth/logout` | planned | cabut token |
| GET | `/api/v1/me` | planned | profil pengguna, peran, outlet |

### Katalog & bahan
| Method | Path | Status | Catatan |
|---|---|---|---|
| GET/POST | `/api/v1/categories` | planned | daftar/buat kategori |
| PATCH/DELETE | `/api/v1/categories/{id}` | planned | ubah/hapus (hapus hanya jika tidak dipakai) |
| GET/POST | `/api/v1/ingredients` | planned | daftar (termasuk `current_stock`, `current_avg_cost`) / buat bahan + konversi |
| PATCH | `/api/v1/ingredients/{id}` | planned | ubah nama, yield_percent, konversi, aktif |
| GET | `/api/v1/ingredients/{id}/batches` | planned | batch + sisa + kedaluwarsa (termasuk yang kedaluwarsa) |
| POST | `/api/v1/purchases` | planned | pembelian: item + qty + satuan + harga + expiresAt → batch baru + avg baru |
| POST | `/api/v1/waste` | planned | catat waste: `{ batchId, quantity }` |
| POST | `/api/v1/stock-opname` | planned | opname per bahan: `{ items: [{ ingredientId, physicalQty }], note }` |

### Menu, varian, resep
| Method | Path | Status | Catatan |
|---|---|---|---|
| GET/POST | `/api/v1/menus` | planned | daftar (filter kategori, aktif) / buat menu + varian + resep dalam satu payload |
| GET | `/api/v1/menus/{id}` | planned | detail: varian, resep, modifier, HPP & margin (hanya detail) |
| PATCH | `/api/v1/menus/{id}` | planned | ubah nama, kategori, aktif, urutan |
| PUT | `/api/v1/menus/{id}/recipes` | planned | ganti resep dasar: `yieldPortion`, item bahan |
| POST | `/api/v1/menus/{id}/variants` | planned | tambah varian (nama, harga jual, modifier) |
| PATCH/DELETE | `/api/v1/variants/{id}` | planned | ubah/hapus varian |
| GET | `/api/v1/catalog/sync` | planned | snapshot katalog untuk cache offline kasir (menu, varian, harga, kategori, metode bayar) |

### Shift
| Method | Path | Status | Catatan |
|---|---|---|---|
| POST | `/api/v1/shifts` | planned | buka shift `{ openingCash }` |
| GET | `/api/v1/shifts/active` | planned | shift aktif kasir yang login |
| POST | `/api/v1/shifts/{id}/close` | planned | `{ countedCash }` → ringkasan + selisih |
| GET | `/api/v1/shifts` | planned | riwayat shift (pemilik) |

### Penjualan
| Method | Path | Status | Catatan |
|---|---|---|---|
| POST | `/api/v1/sales` | planned | payload: item (menu, varian, qty, harga snapshot, diskon item), diskon transaksi, payment(s), shiftId, idempotencyKey; response: sale + receipt data. Juga dipakai antrean offline |
| GET | `/api/v1/sales` | planned | riwayat (filter tanggal, kasir, shift) |
| GET | `/api/v1/sales/{id}` | planned | detail untuk cetak ulang |

### Laporan (pemilik)
| Method | Path | Status | Catatan |
|---|---|---|---|
| GET | `/api/v1/reports/gross-profit?date=` | planned | laba kotor harian per menu (pendapatan bersih, HPP, laba kotor) |
| GET | `/api/v1/reports/sales-daily?date=` | planned | jumlah transaksi, omzet, per metode bayar |
| GET | `/api/v1/reports/stock-adjustments?from=&to=` | planned | waste, shortage, adjustment loss/gain |

### Utilitas
| Method | Path | Status | Catatan |
|---|---|---|---|
| GET | `/api/v1/health` | planned | health check (stack baru) |
| GET | `/api/v1/info` | implemented | smoke endpoint (scaffold lama) |

## Aturan kontrak

1. Perubahan breaking memerlukan prefix versi baru.
2. Setiap endpoint punya minimal satu integration test sebelum ditandai `implemented`.
3. OpenAPI di-generate dari kode, bukan ditulis tangan.
4. Semua endpoint mutasi mengembalikan hasil idempoten bila `Idempotency-Key` sama dikirim ulang.
5. Endpoint `/api/v1/sales` adalah satu-satunya jalur pembuatan penjualan — baik online maupun replay offline.
