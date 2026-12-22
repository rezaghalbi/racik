---
name: TypeScript slice
description: Resep menambah satu vertical slice di modul NestJS + Drizzle (migrasi, schema, repository, service, controller, test) dengan konvensi proyek ini.
---

# TypeScript slice

Satu slice = satu perilaku yang bisa didemokan, dari database sampai endpoint.

## Urutan kerja

1. **Migrasi** — `drizzle/NNNN_{snake_case}.sql` + entri baru di `drizzle/meta/_journal.json`
2. **Schema Drizzle** — `apps/api/src/<modul>/schema.ts` (atau `apps/api/src/db/schema.ts` untuk baseline)
3. **Repository** — `apps/api/src/<modul>/<nama>.repository.ts`, satu-satunya tempat query Drizzle
4. **Service** — `apps/api/src/<modul>/<nama>.service.ts`, logika bisnis di sini
5. **DTO + Controller** — `apps/api/src/<modul>/<nama>.controller.ts`, `dto/*.dto.ts`
6. **Test** — unit untuk domain, test API (Supertest) untuk controller

## Konvensi

- Folder per modul, bukan per layer global: `catalog`, `recipe`, `sales`, `reporting`.
- Dependensi satu arah: `sales → recipe → catalog`; `reporting` hanya membaca.
- Row/entity database tidak pernah keluar dari service; controller mengembalikan DTO.
- Validasi input di controller/DTO, aturan bisnis di domain/service.
- Uang, biaya, kuantitas: `decimal.js` (`new Decimal(value)`), skala eksplisit, `RoundingMode.ROUND_HALF_UP`. Jangan `number` untuk uang.
- Waktu: `Date` UTC di domain, kolom `TIMESTAMPTZ`.
- ID: UUID v7.
- Error memakai format di `docs/04-api-contract.md`, bukan stack trace.
- Nama fungsi menjelaskan niat: `calculateMenuCost`, bukan `processData`.
- Jangan menghubungkan database saat bootstrap aplikasi; test unit/API harus jalan tanpa Postgres.

## Test minimum per slice

| Jenis | Lokasi | Isi |
|---|---|---|
| Unit | `apps/api/test/<modul>/` atau `apps/api/src/<modul>/*.spec.ts` | aturan bisnis, kasus batas, pembulatan |
| API | `apps/api/test/<modul>/*.spec.ts` | status HTTP, validasi, bentuk error |
| Integrasi | `apps/api/test/<modul>/*.int.spec.ts` | query Drizzle terhadap Postgres asli (CI) |

## Selesai bila

- Migrasi bisa dijalankan dari database kosong (`pnpm --filter @racik/api db:migrate` di Codespace)
- `pnpm typecheck`, `pnpm test`, `pnpm build` hijau di CI
- `docs/04-api-contract.md` diperbarui untuk endpoint baru
