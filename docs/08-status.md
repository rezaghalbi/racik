# 08 — Status

> Terakhir diperbarui: 2026-12-22 (sesi brainstorm & desain lengkap)
> Rencana: `docs/07-plan.md`

## Selesai (berbukti)

- Scaffold Spring Boot 4 + Flyway + CI — commit `c2eecd0`; konfigurasi agent/command/skill — commit `3167797`.
- Dokumen awal `docs/00-glossary.md` … `docs/06-runbook.md`, ADR-0001–0002.
- Sesi setup workflow: 6 command global, 2 command lokal, `.devcontainer/devcontainer.json`, `docs/07-plan.md`, `docs/08-status.md`.
- Repo publik: https://github.com/rezaghalbi/racik — `main` hijau di GitHub Actions (run `51057140936`, 2026-12-22).
- `docs/riset/2026-11-riset-pasar.md` sudah di-commit.
- **Sesi brainstorm & desain 2026-12-22**:
  - Perubahan rencana: discovery ditunda; desain lengkap dulu → build → review bareng.
  - Riset kompetitor UX: `docs/riset/2026-12-kompetitor-ux.md` (Kasir Pintar, Majoo, Moka, Qasir, Olsera, Pawoon, Bisakasir, Loyverse).
  - Desain UX & alur: `docs/09-ux-flows.md` (satu app role-based, PWA Android-first, ≤ 3 tap, offline queue, shift, payment extensible, print adapter).
  - Update `docs/02-scope.md`, `docs/03-domain-model.md`, `docs/04-api-contract.md`, `docs/01-discovery.md` (catatan ditunda).
  - ADR accepted: 0003 (moving weighted average), 0004 (konsumsi stok sinkron/FEFO), 0005 (stack TypeScript full-stack).
  - `AGENTS.md` diperbarui ke stack TypeScript (NestJS + React/Vite PWA + Postgres + Drizzle + decimal.js).
  - Keputusan kunci: satu app role-based; multi-tenant shared DB + `outlet_id`; offline antrean transaksi; pembayaran extensible (Tunai, QRIS statis, Transfer); varian = resep dasar + modifier; yield di bahan (diserap ke biaya); avg standar; stok kurang → shortage; opname per bahan; tanpa void setelah bayar/park order/meja.
- **P3 migrasi scaffold ke TypeScript** — commit `c20cbe1`; CI hijau (run `51077776322`, `typecheck` + `test` + `build`): pnpm workspace, `apps/api` NestJS (`/api/v1/info`, `/api/v1/health`), `apps/web` React + Vite PWA + Tailwind, `drizzle/0001_baseline.sql`, CI baru; scaffold Kotlin dihapus.

## Sedang dikerjakan / menunggu review

- Review pemilik atas dokumen desain (`docs/02`, `03`, `04`, `09`, ADR-0003..0005) — boleh dikoreksi selama build.
- Verifikasi `.devcontainer` di Codespace (sisa P0).

## Next step

1. Mulai **P4 slice `catalog`**: kategori, bahan, konversi, pembelian → batch, waste, opname, moving average + unit test konversi/yield/pembulatan.
2. Lanjut slice `recipe` (P5) → `sales` + UI kasir (P6) → `reporting` + cetak (P7), satu slice per sesi.
3. Setelah build pertama: review bareng pemilik → discovery/wawancara (P2) → deploy & runbook.

## Keputusan terbuka

- ~~Repo privat/publik~~ → **publik** (`github.com/rezaghalbi/racik`, 2026-12-22).
- ~~Discovery dulu sebelum build~~ → **ditunda** (2026-12-22).
- ~~Bentuk MVP~~ → **satu aplikasi role-based, kasir PWA dulu** (2026-12-22).
- ~~Stack~~ → **TypeScript: NestJS + React/Vite PWA + Postgres + Drizzle** (ADR-0005).
- ~~Multi-tenant~~ → shared DB + `outlet_id` sejak awal (2026-12-22).
- ~~Offline~~ → antrean transaksi offline (2026-12-22).
- Mekanisme token auth detail (opaque bearer token diusulkan; final sebelum slice auth).
- Target deploy & biaya bulanan (ditunda).
- Harga jual & model paket (belum dikunci).

## Jebakan

- Cloud-first: tidak ada Docker/compile/build/test lokal → verifikasi hanya CI/Codespaces.
- Cetak thermal: printer Bluetooth SPP murah tidak didukung PWA murni (Web Bluetooth hanya BLE) → jalur Capacitor/RawBT disiapkan.
- `decimal.js` wajib untuk uang; `number` dilarang.
- Scaffold Kotlin/Gradle masih ada sampai P3 selesai — jangan menambah kode Kotlin baru.
- MCP Supabase global sudah dinonaktifkan; konfigurasi project-scoped ada di `JogjaComerce/opencode.json`.
- API key provider masih plaintext di `~/.config/opencode/opencode.json` — dirapikan nanti.
