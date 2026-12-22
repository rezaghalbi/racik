---
name: SQL migration
description: Aturan penulisan migrasi SQL forward-only bernomor untuk proyek Racik (folder drizzle/).
---

# SQL migration

## Penamaan

`NNNN_{snake_case}.sql` di `drizzle/` (root repo).
`NNNN` berurutan tanpa celah, mulai `0001_baseline.sql`. Contoh: `0002_create_ingredient.sql`.

Drizzle Migrator membaca `drizzle/meta/_journal.json`; setiap migrasi baru = file SQL baru
+ satu entri journal baru (`idx`, `version: "7"`, `when`, `tag` = nama file tanpa `.sql`).

## Aturan keras

1. Migrasi yang sudah pernah dijalankan **tidak boleh diedit**. Perbaikan = migrasi baru.
2. Forward-only. `DROP TABLE`/`DROP COLUMN` hanya dengan ADR dan rencana backup.
3. Selalu idempoten secara logika: `CREATE TABLE` tanpa `IF NOT EXISTS` (biar gagal cepat bila salah).
4. Jangan menaruh data rahasia atau data pelanggan di migrasi.
5. **Jangan** memakai `drizzle-kit generate` untuk menimpa baseline manual; tulis SQL dan journal dengan tangan (boleh pakai `drizzle-kit` hanya untuk cek), lalu cocokkan `apps/api/src/db/schema.ts`.

## Tipe kolom proyek ini

| Data | Tipe |
|---|---|
| Uang, biaya, kuantitas | `NUMERIC(19,4)` |
| Waktu | `TIMESTAMPTZ` |
| ID | `UUID` |
| Nama, kode | `TEXT` (bukan `VARCHAR(n)` tanpa alasan) |
| Boolean | `BOOLEAN NOT NULL DEFAULT false` |

## Index

Tambahkan index bila kolom dipakai di `WHERE`/`JOIN` pada alur utama.
Penamaan: `idx_<tabel>_<kolom>`.

## Verifikasi

Migrasi wajib berjalan dari database kosong. Di CI/Codespace, jalankan terhadap service
Postgres (`make up` lalu `pnpm --filter @racik/api db:migrate`) — bukan in-memory — begitu
migrasi domain pertama ada.
