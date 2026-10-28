---
name: Flyway migration
description: Aturan penulisan migrasi Flyway PostgreSQL untuk proyek Racik.
---

# Flyway migration

## Penamaan

`V{n}__{snake_case}.sql` di `src/main/resources/db/migration/`.
`n` berurutan tanpa celah. Contoh: `V2__create_ingredient.sql`.

## Aturan keras

1. Migrasi yang sudah pernah dijalankan **tidak boleh diedit**. Perbaikan = migrasi baru.
2. Forward-only. `DROP TABLE`/`DROP COLUMN` hanya dengan ADR dan rencana backup.
3. Selalu idempoten secara logika: `CREATE TABLE` tanpa `IF NOT EXISTS` (biar gagal cepat bila salah).
4. Jangan menaruh data rahasia atau data pelanggan di migrasi.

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

Migrasi wajib berjalan dari database kosong. Di CI, jalankan terhadap service Postgres —
bukan H2 — begitu migrasi domain pertama ada.
