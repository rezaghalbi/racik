# AGENTS.md — Racik

F&B point-of-sale dengan **costing engine berbasis resep**. Produk nyata, bukan proyek latihan.
Target pengguna: kafe/warung kecil di Indonesia, 30–300 transaksi/hari, satu outlet.

## Stack (jangan diganti tanpa ADR)

| Bagian | Versi / pilihan |
|---|---|
| Bahasa | TypeScript |
| Runtime | Node 24 LTS |
| Package manager | pnpm (workspace) |
| Backend | NestJS + Drizzle ORM |
| Frontend | React + Vite PWA + Tailwind (Capacitor-ready, Android-first) |
| Uang | `decimal.js` (bukan `number`) |
| PostgreSQL | 17 |
| Migrasi | file SQL forward-only bernomor (`drizzle/`) |
| Test | Vitest (unit), Supertest (API), Playwright (E2E); Postgres asli di CI |

Catatan: keputusan ganti stack dari Kotlin/Spring Boot ada di `docs/05-adr/0005-typescript-fullstack.md`.
Scaffold Kotlin lama (`src/`, `build.gradle.kts`, `gradlew`, `.github/workflows/ci.yml` versi Gradle) masih ada
sampai fase migrasi scaffold di `docs/07-plan.md` selesai. Jangan menambah kode Kotlin baru.

## Perintah (cloud-only)

**Dilarang menjalankan Docker, compile, build, atau test di mesin lokal.** Semua eksekusi lewat GitHub Actions (CI) atau Codespaces.

```bash
# dari lokal — hanya untuk memantau CI
gh run list --limit 5 && gh run watch <id> --exit-status
gh run view <id> --log-failed

# di Codespaces (cloud) saja — setelah scaffold TypeScript dibuat
pnpm install
pnpm test                # unit + API test
pnpm build               # build api + web
make up                  # postgres + adminer (compose)
```

Verifikasi nyata hanya lewat CI atau Codespaces. Jangan pernah mengklaim "sudah jalan" tanpa bukti dari keduanya.

## Layout

```
apps/api/                    NestJS API — modul catalog, recipe, sales, reporting
apps/web/                    React + Vite PWA (Capacitor-ready)
packages/                    tipe/kontrak bersama (bila ada)
drizzle/                     migrasi SQL forward-only
docs/                        discovery, scope, domain, UX, ADR, runbook, plan, status
platform/                    compose, Dockerfile, terraform, observability
```

Catatan: scaffold Kotlin lama (`src/`, `build.gradle.kts`, `gradlew`, test Kotlin) akan dihapus saat migrasi scaffold.

## Aturan arsitektur

- **Modular monolith.** Modul: `catalog`, `recipe`, `sales`, `reporting`. Satu arah dependensi:
  `sales → recipe → catalog`. `reporting` boleh membaca semua, tidak boleh dipanggil balik.
- Antar modul hanya lewat antarmuka publik. **Dilarang** memanggil repository modul lain.
- Tanpa microservices, tanpa message broker, sampai ada ADR yang menyatakan sebaliknya.
- Tidak ada multi-outlet per bisnis; satu outlet per tenant dengan `outlet_id` di semua tabel domain.
- Offline MVP hanya antrean transaksi (lihat `docs/09-ux-flows.md` dan ADR-0004); bukan full offline-first.

## Aturan kode

- Uang dan biaya: `decimal.js` dengan skala eksplisit. **Dilarang** `number`/float untuk uang.
- ID: UUID v7. Waktu: UTC di domain, `TIMESTAMPTZ` di database.
- Entity/row database tidak pernah keluar dari layer service; gunakan DTO di controller.
- Validasi input di controller/DTO, aturan bisnis di domain.
- Error memakai format di `docs/04-api-contract.md`, bukan stack trace.
- Nama kelas/fungsi menjelaskan niat, bukan tipe (`calculateMenuCost`, bukan `processData`).

## Aturan database

- Semua perubahan skema lewat file SQL bernomor `NNNN_{snake_case}.sql` di `drizzle/`
  (forward-only). Migrasi yang sudah pernah dijalankan **tidak boleh diubah**.
- Forward-only: tidak ada `DROP` destruktif tanpa ADR dan backup.
- Kolom uang: `NUMERIC(19,4)`. Kuantitas: `NUMERIC(19,4)`. Jangan pakai `FLOAT`.

## Aturan test

- Setiap slice berakhir dengan test yang menjelaskan perilaku, bukan mengejar coverage.
- Logika domain (konversi satuan, HPP, FEFO) wajib punya unit test termasuk kasus pembulatan.
- Test integrasi memakai Postgres asli (skema + migrasi) sejak migrasi domain pertama ada.
- Alur transaksi kritis (bayar → stok FEFO → struk/snapshot) wajib punya test regresi.

## Aturan dokumen

Tulis ADR di `docs/05-adr/` bila keputusan: mengubah stack, memilih algoritma biaya,
memisahkan modul menjadi service, atau mengubah format API. Perbarui indeks di `docs/05-adr/README.md`.

## Kontrak kerja dengan pemilik proyek

1. **Jelaskan sebelum menulis.** Sebut masalah, pilihan, dan alasan pilihan itu. Tunggu persetujuan.
2. **Satu slice per sesi.** Berhenti di batas slice; jangan lanjut tanpa diminta.
3. **Bagian yang menentukan pemahaman diketik pemilik**, bukan agent: konversi satuan, HPP,
   FEFO, dan aturan pembulatan. Agent menjelaskan dan mengoreksi.
4. **Jangan menambah dependency** tanpa bertanya lebih dulu.
5. **Akhir sesi:** minta pemilik menjelaskan slice itu dalam 3 kalimat. Kalau tidak bisa,
   mundur dan jelaskan ulang — jangan lanjut.
6. Jangan menulis kode yang tidak bisa dipertanggungjawabkan pemiliknya di wawancara.

## Workflow

- Command global: `/brainstorm`, `/spec`, `/design-brief`, `/plan`, `/handover`, `/adr`.
- Command lokal: `/slice`, `/review`, `/adr`, `/ci`, `/plan` (→ `docs/07-plan.md`), `/handover` (→ `docs/08-status.md`).
- Rencana & status: `docs/07-plan.md` dan `docs/08-status.md`. Perbarui di akhir sesi.
- Gerbang mengikuti `docs/07-plan.md` (diperbarui 2026-12-22: discovery ditunda; desain/scope hasil brainstorm disepakati dulu, review bareng, slice boleh mulai).

## Efisiensi

- Cari dengan `grep`/`glob` sebelum membaca file. Jangan baca file besar untuk 5 baris.
- Jangan mengulang isi dokumen di jawaban; tunjuk path-nya.
- Jangan membuat scaffolding spekulatif. Bangun hanya yang ada di `docs/02-scope.md`.

## Status sekarang

- [x] Scaffold, CI, dokumentasi awal
- [x] `.devcontainer` untuk Codespaces (dibuat 2026-12-22; verifikasi di Codespace belum)
- [x] Brainstorm & desain lengkap (docs/02, 03, 04, 09, ADR-0003/0004/0005) — 2026-12-22
- [ ] Migrasi scaffold ke TypeScript (NestJS + Vite PWA) + CI baru
- [ ] Discovery 5 pelaku F&B (`docs/01-discovery.md`) — **ditunda** sampai review bareng build pertama

## Pertanyaan yang belum diputuskan

Mekanisme token auth detail · target deploy & biaya · harga jual · validasi discovery (menyusul).
Jangan mengasumsikan jawabannya; tanyakan.
