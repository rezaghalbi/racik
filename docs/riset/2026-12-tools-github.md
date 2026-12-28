# Riset tools GitHub untuk pembangunan Racik — Desember 2026

> Diakses 25 Des 2026 via `gh api`, registry npm, docs resmi. ★ = pembulatan GitHub API (bukan tren unduhan).
> Stack acuan: pnpm workspace, NestJS 11, Drizzle ORM, PostgreSQL 17, React 19 + Vite 6 PWA, Tailwind 4, Vitest 3.
> Aturan proyek: **tidak menambah dependency tanpa persetujuan pemilik**.

## A. Backend (NestJS, Drizzle, UUID)

| Nama (versi) | Repo | ★ | Lisensi | Push terakhir | Kegunaan | Rekomendasi | Risiko |
|---|---|---|---|---|---|---|---|
| nestjs-zod 5.6.0 (+ zod 4.6.7) | github.com/BenLorantfy/nestjs-zod | 1,1k | MIT | 23 Des 2026 | DTO validasi + schema OpenAPI dari zod | ADOPT (P4) | maintainer tunggal; peer swagger ≤ ^11 |
| @nestjs/swagger 11.4.8 | github.com/nestjs/swagger | 1,9k | MIT | 24 Des 2026 | OpenAPI `/api/v1` | ADOPT (P4) | jangan 12.2.0 (butuh Nest 12) |
| @scalar/nestjs-api-reference 1.2.51 | github.com/scalar/scalar | 16,6k | MIT | 25 Des 2026 | UI docs OpenAPI | ADOPT (P4) | butuh Node ≥22 (kita Node 24) |
| @nestjs/throttler 6.8.0 | github.com/nestjs/throttler | 717 | MIT | 24 Des 2026 | rate limit login/PIN | ADOPT (slice auth) | storage default in-memory; lockout PIN tetap state DB |
| @nestjs/config 12.1.2 | github.com/nestjs/config | 595 | MIT | 24 Des 2026 | config env + validasi | ADOPT (P4) | peer Nest 11/12 |
| nestjs-pino 5.3.2 (+ pino-http 11) | github.com/iamolegga/nestjs-pino | 1,6k | MIT | 19 Des 2026 | structured log + traceId | ADOPT (P4) | butuh Nest ≥11.0.8 (^11 → 11.2.x) |
| helmet 9.0.0 + @nestjs/terminus 12.2.1 | github.com/helmetjs/helmet · nestjs/terminus | 10,8k · 746 | MIT | 15 · 20 Des 2026 | header keamanan; health ping DB | ADOPT (P4) | — |
| drizzle-orm 0.45.4 + drizzle-kit 0.31.11 | github.com/drizzle-team/drizzle-orm | 36,7k | Apache-2.0 | 25 Des 2026 | ORM + migrasi SQL | ADOPT (sudah ada; bump 0.44→0.45) | stable 0.45.4; 1.0 masih rc; jangan `push` di prod |
| uuid 14.0.3 (v7) | github.com/uuidjs/uuid | 15,3k | MIT | 8 Des 2026 | UUID v7 + Idempotency-Key | ADOPT | v7 tersedia sejak v11; jangan campur dengan `uuidv7` |
| @nestjs/drizzle 0.0.2 | github.com/nestjs/drizzle | 25 | MIT | 19 Des 2026 | modul DI Drizzle resmi | EVALUATE | masih 0.0.2; wiring manual sudah jalan |

## B. Frontend — offline, PWA, UI

| Nama (versi) | Repo | ★ | Lisensi | Push terakhir | Kegunaan | Rekomendasi | Risiko |
|---|---|---|---|---|---|---|---|
| vite-plugin-pwa 2.0.0 | github.com/vite-pwa/vite-plugin-pwa | 4,3k | MIT | 12 Des 2026 | SW + manifest (scaffold ^0.21.1) | ADOPT (P6, bump) | butuh workbox ^7.4.1, Node ≥20.19 |
| dexie 4.4.7 + dexie-react-hooks 4.4.0 | github.com/dexie/Dexie.js | 14,7k | Apache-2.0 | 25 Des 2026 | outbox offline + cache katalog | ADOPT (P6) | kirim antrean butuh single-flight (`navigator.locks`); tes di Playwright |
| @tanstack/react-query 5.108.9 | github.com/TanStack/query | 50,9k | MIT | 25 Des 2026 | server state/cache | EVALUATE (opsional) | bukan untuk antrean offline |
| shadcn/ui (CLI) + radix-ui 1.9.1 | github.com/shadcn-ui/ui · radix-ui/primitives | 131,6k · 19,9k | MIT | 25 Des 2026 | komponen aksesibel Tailwind 4 + React 19 | ADOPT (P6) | kode disalin ke repo; pilih Radix atau Base UI |
| lucide-react 1.96.0 + sonner 2.0.8 | github.com/lucide-icons/lucide · emilkowalski/sonner | 26,7k · 13,7k | ISC · MIT | 24 · 21 Des 2026 | ikon garis; toast | ADOPT (P6) | lucide sudah v1 |
| vaul 1.1.2 | github.com/emilkowalski/vaul | 8,9k | MIT | dorman (rilis 2024) | bottom sheet | EVALUATE | default: Radix Dialog + CSS sheet |

## C. Cetak thermal & Capacitor

| Nama (versi) | Repo | ★ | Lisensi | Push terakhir | Kegunaan | Rekomendasi | Risiko |
|---|---|---|---|---|---|---|---|
| @point-of-sale/receipt-printer-encoder 4.0.1 | github.com/at-point-of-sale/ReceiptPrinterEncoder | 336 | MIT | 18 Sep 2026 | encoder ESC/POS 58mm | EVALUATE (P7) | pilih satu encoder |
| node-thermal-printer 4.7.0 | github.com/Klemen1337/node-thermal-printer | 920 | ISC/MIT | 18 Des 2026 | kirim bytes LAN TCP 9100 dari Node | EVALUATE (P7) | API cloud tak bisa jangkau LAN outlet; butuh print-bridge lokal |
| @capacitor-community/bluetooth-le 9.0.0 | github.com/capacitor-community/bluetooth-le | 360 | MIT | 16 Des 2026 | BLE GATT | EVALUATE | tidak mendukung Bluetooth Classic/SPP |
| capacitor-thermal-printer 0.2.5 | github.com/Malik12tree/capacitor-thermal-printer | 32 | MIT | 5 Feb 2025 | cetak SPP (SDK Rongta), Android+iOS | EVALUATE (P7+) | peer Capacitor ^7 (Cap 9 belum); 1 maintainer |
| ionic-team/capacitor 9.2.1 + @capacitor/network | github.com/ionic-team/capacitor | 17,4k | MIT | 22 Des 2026 | wrapper APK Android | EVALUATE (setelah PWA teruji) | Cap 9 butuh Node 24, AGP 9.4.1, compileSdk/target 37, minSdk 26 |

Catatan cetak: RawBT (`rawbt:base64,...` atau intent) hanya bisa dipicu dari gesture tap di Chrome Android → auto-print PWA tanpa tap tidak mungkin; printer LAN butuh print-bridge di outlet atau cetak dari klien; plugin SPP komunitas tertinggal dari Capacitor 9. **Putuskan topologi cetak pertama di P7 sebelum menambah dependency.**

## D. Test, tooling, lain-lain

| Nama (versi) | Repo | ★ | Lisensi | Push terakhir | Kegunaan | Rekomendasi | Risiko |
|---|---|---|---|---|---|---|---|
| @playwright/test 1.66.1 | github.com/microsoft/playwright | 103k | Apache-2.0 | 25 Des 2026 | E2E alur kasir, offline | ADOPT (P6) | test SW rawan flaky → tunggu event |
| @testing-library/react 16.3.3 + user-event 14.6.15 | github.com/testing-library/react-testing-library | 19,7k | MIT | 27 Agu 2026 | unit test komponen | ADOPT (P6) | butuh @testing-library/dom 10; jest-dom 6.10.0 untuk Vitest 3 |
| Biome 2.6.12 | github.com/biomejs/biome | 26,5k | MIT/Apache-2.0 | 25 Des 2026 | lint + format 1 tool | ADOPT (P4) | lint berbasis tipe belum selengkap typescript-eslint |
| Dependabot | github.com/dependabot/dependabot-core | 5,9k | MIT | 23 Des 2026 | update dependency otomatis | ADOPT (`.github/dependabot.yml`) | — |
| Actions bump | checkout v7 · setup-node v7 · pnpm/action-setup v6 | — | MIT | Des 2026 | CI | ADOPT (kecil) | baca changelog runtime Node action |
| @node-rs/argon2 2.2.2 | github.com/napi-rs/node-rs | 1,5k | MIT | 25 Des 2026 | hash password/PIN (argon2id) | EVALUATE (slice auth) | alternatif 0-dep: `crypto.scrypt` |
| @date-fns/tz 1.5.0 / temporal-polyfill 1.0.9 | github.com/date-fns/date-fns · fullcalendar/temporal-polyfill | 36,7k · 802 | MIT | 26 Okt · 29 Nov 2026 | timezone outlet | EVALUATE (P7) | paling hemat: `AT TIME ZONE` di SQL + `Intl` |
| nestjs-cls 7.1.0 + transactional 4.0.4 | github.com/Papooch/nestjs-cls | 717 | MIT | 8 Des 2026 | propagasi `tx` lintas service | EVALUATE | 3 paket; alternatif parameter `tx` eksplisit |
| openapi-typescript 7.13.0 | github.com/openapi-ts/openapi-typescript | 8,5k | MIT | 29 Nov 2026 | tipe klien web dari OpenAPI | EVALUATE (P6/P7) | tambah langkah codegen |
| vitest 5.1.2 | github.com/vitest-dev/vitest | 17,7k | MIT | 24 Des 2026 | bump dari scaffold ^3 | EVALUATE (slice tooling) | butuh Vite ^6.4/7/8; unplugin-swc 2 butuh @swc/core |
| lefthook 2.3.3 | github.com/evilmartians/lefthook | 9,1k | MIT | 22 Des 2026 | pre-commit `biome check` | EVALUATE | cloud-first: lokal hanya lint ringan |

## E. Sengaja tidak disarankan

| Tool | Alasan |
|---|---|
| brocoders/nestjs-boilerplate, knaadh/nestjs-drizzle | Tidak ada starter NestJS+Drizzle+React/Vite matang & aktif → lanjut scaffold sendiri |
| RxDB, PowerSync, Electric, WatermelonDB | Sync engine penuh / lock-in / RN-only; kebutuhan hanya antrean + cache → Dexie cukup |
| @node-escpos/*, song940/escpos | Stale ±2,5 tahun |
| capacitor-bluetooth-printer, capacitor-rawbt | Tidak untuk Capacitor 9 / tidak di npm → pakai URL RawBT atau plugin native kecil |
| @nestjs/idempotency | Store generik tidak atomik dengan insert sale → `UNIQUE(outlet_id, idempotency_key)` + `ON CONFLICT` dalam `db.transaction` |
| drizzle-zod, drizzle-seed | Aturan bisnis di domain (bukan cermin tabel); seed pakai SQL fixture |
| @js-temporal/polyfill, testcontainers, MSW, pglite, TanStack Table, husky | Belum perlu / tidak sesuai cloud-first / Postgres asli di CI lebih sederhana |
| vaul (default), @base-ui/react, receiptline, web-escpos-printer | Dorman / dua fondasi UI / berlebih / terlalu baru |

## F. Prioritas

**Wajib/boleh sekarang (P4 API):**
1. `nestjs-zod` + `zod` + `@nestjs/swagger` 11.4.8 + `@scalar/nestjs-api-reference`
2. `nestjs-pino` + `pino-http` + `@nestjs/config` + `@nestjs/throttler` + `helmet` + `@nestjs/terminus`
3. `uuid` 14 (v7)
4. `Biome` + bump GitHub Actions + `.github/dependabot.yml`
5. bump minor `drizzle-orm` 0.44→0.45.4 (alur migrasi tetap)

**Boleh sekarang (P6 sales + UI kasir):**
6. `vite-plugin-pwa` 2 + `dexie` + `dexie-react-hooks`
7. `shadcn/ui` + `radix-ui` + `lucide-react` + `sonner`
8. `@playwright/test` + `@testing-library/react` + `user-event` + `@testing-library/dom`
9. `@node-rs/argon2` (slice auth; alternatif `crypto.scrypt`)

**Nanti (P7 reporting + cetak; P7+ Capacitor):**
10. Encoder struk + `node-thermal-printer` (setelah topologi cetak diputuskan)
11. `capacitor` + `@capacitor/network`; plugin SPP perlu evaluasi/fork
12. Evaluasi ringan: `openapi-typescript`, `@tanstack/react-query`, `nestjs-cls`, `@nestjs/drizzle`, `@date-fns/tz`, bump Vitest 5, `lefthook`

## G. Risiko arsitektur yang terungkap

1. NestJS 12 sudah rilis (12.7.6); tetap di Nest 11 (11.2.15) untuk MVP; `@nestjs/swagger` 11.4.8.
2. Drizzle stable 0.45.4; 1.0 masih rc; `@nestjs/drizzle` 0.0.2 → wiring manual dulu.
3. Cetak: putuskan topologi (RawBT gesture / print-bridge LAN / Capacitor plugin) sebelum tambah dependency; auto-print PWA tanpa tap tidak mungkin dengan RawBT.
4. Versi: `@testing-library/jest-dom` 6.10.0 (Vitest 3), `vite-plugin-pwa` 2 butuh workbox 7.4.1.
