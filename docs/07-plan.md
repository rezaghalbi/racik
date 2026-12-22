# 07 — Rencana kerja

> Terakhir diperbarui: 2026-12-22 (sesi brainstorm & desain)
> Acuan: `docs/01-discovery.md`, `docs/02-scope.md`, `docs/03-domain-model.md`, `docs/09-ux-flows.md`, `AGENTS.md`

## Tujuan

Racik MVP dipakai satu outlet nyata: aplikasi kasir PWA Android-first yang satset (satu layar, ≤ 3 tap), HPP per menu (moving weighted average), batch FEFO, pengurangan stok otomatis saat penjualan, shift sederhana, antrean transaksi offline, dan laporan laba kotor harian.

## Definition of done (MVP)

Disalin dari `docs/02-scope.md` — ubah di sana dulu kalau berubah:

- [ ] Discovery terdokumentasi (menyusul setelah review bareng)
- [x] Domain model dan state transitions terdokumentasi
- [ ] Costing engine punya unit test, termasuk kasus pembulatan
- [ ] Deployed dengan CI/CD, Terraform, dan runbook
- [ ] Satu outlet nyata memakai, minimal satu minggu

## Gerbang

| Gate | Syarat | Status |
|---|---|---|
| G1 — Discovery | 5 wawancara tercatat di `docs/01-discovery.md`; keputusan Proceed/Pivot/Stop | ⏸ **ditunda** (keputusan pemilik 2026-12-22: desain → build → review bareng → wawancara menyusul) |
| G2 — Desain & scope | `docs/02-scope.md`, `03-domain-model.md`, `09-ux-flows.md`, `04-api-contract.md` disepakati pemilik | ✅ 2026-12-22 (divalidasi lewat review bareng setelah build pertama) |
| G3 — Keputusan teknis | ADR-0003/0004/0005 accepted; frontend, multi-tenant, offline, login diputuskan | ✅ 2026-12-22 (deploy & detail token auth masih terbuka) |
| G4 — Verifikasi | Repo punya remote GitHub; `main` hijau di GitHub Actions | ✅ 2026-12-22 (run `51057140936`) |

Aturan (diperbarui 2026-12-22): discovery ditunda; slice domain boleh mulai setelah desain/scope disepakati. Pemilik memilih: desain lengkap dulu → build → tunjukkan → review bareng apa yang kurang dan tidak perlu.

**Cloud-first:** tidak ada Docker, compile, build, atau test di mesin lokal. Semua eksekusi lewat GitHub Actions (CI) atau Codespaces. Mesin lokal hanya untuk menulis kode, `git`, `gh`, dan perintah ringan.

## Fase

| # | Isi | File disentuh | Verifikasi | Ukuran | Status |
|---|---|---|---|---|---|
| P0 | `.devcontainer` + remote GitHub + CI hijau | `.devcontainer/devcontainer.json`, `.github/workflows/ci.yml` | `gh run watch <id> --exit-status`; `pnpm build` di Codespace | S | doing (remote + CI ✅; Codespace belum) |
| P1 | Brainstorm & desain lengkap: scope, domain, UX, API, ADR-0003/0004/0005, riset kompetitor UX | `docs/02-scope.md`, `03-domain-model.md`, `04-api-contract.md`, `09-ux-flows.md`, `05-adr/0003..0005`, `riset/2026-12-kompetitor-ux.md` | review pemilik | M | ✅ 2026-12-22 |
| P2 | Discovery 5 pelaku F&B + wawancara susulan | `docs/01-discovery.md` | review pemilik; sinyal hijau ≥ 3 dari 5 | S | ditunda |
| P3 | **Migrasi scaffold ke TypeScript**: pnpm workspace, NestJS API (`/api/v1/health`, `/api/v1/info`), React + Vite PWA (shell + PWA manifest), Drizzle baseline, CI baru; hapus scaffold Kotlin | `apps/api/**`, `apps/web/**`, `drizzle/**`, `package.json`, `pnpm-workspace.yaml`, `.github/workflows/ci.yml`, `AGENTS.md` | CI hijau: build + test + lint | M | todo |
| P4 | Slice `catalog`: kategori, bahan, konversi, pembelian → batch, waste, opname, moving average + unit test konversi/yield/pembulatan | `drizzle/0002_*`.sql`, `apps/api/src/catalog/**`, test | CI hijau + unit test domain | L | todo |
| P5 | Slice `recipe`: menu, varian, modifier, resep dasar, `yield_portion`, HPP & margin (detail) | `drizzle/0003_*`.sql, `apps/api/src/recipe/**`, test | CI hijau + test HPP varian & pembulatan | L | todo |
| P6 | Slice `sales`: shift, penjualan + payment, FEFO + shortage, snapshot HPP, idempotensi/offline replay; UI kasir PWA (satu layar, ≤ 3 tap) | `drizzle/0004_*`.sql, `apps/api/src/sales/**`, `apps/web/src/**`, test | CI hijau + integration test penjualan atomik + E2E alur kasir | L | todo |
| P7 | Slice `reporting` + cetak: laba kotor harian per menu, penjualan harian, selisih stok, shift; adapter cetak (LAN/RawBT/Capacitor) + auto-print | `apps/api/src/reporting/**`, `apps/web/src/**` | CI hijau + test laporan | M | todo |
| P8 | Review bareng build pertama + validasi discovery/wawancara; deploy & runbook | `docs/08-status.md`, `docs/06-runbook.md` | review pemilik | S | todo |

## Risiko & rollback

- Cloud-first: tidak ada Docker/Gradle/pnpm di lokal → semua verifikasi lewat CI/Codespaces; jangan klaim "jalan" tanpa output CI.
- Cetak thermal: printer Bluetooth SPP murah tidak bisa dari PWA murni → jalur Capacitor disiapkan; mulai dari RawBT/LAN.
- Presisi uang di TypeScript: wajib `decimal.js` + unit test pembulatan (HALF_UP 4 desimal).
- Offline: antrean transaksi harus idempoten dan berurutan; konflik/shortage ditandai untuk pemilik.
- Rollback: migrasi forward-only; perubahan skema dibalik dengan migrasi baru, bukan mengedit migrasi lama.
- Discovery bisa membatalkan premis (lihat `docs/riset/2026-11-riset-pasar.md`); keputusan pemilik menunda sampai build pertama direview.

## Next action

1. Review ringkas dokumen desain (`docs/02`, `03`, `04`, `09`, ADR-0003..0005) — boleh dikoreksi sebelum/selama build.
2. Mulai P3: migrasi scaffold ke TypeScript (NestJS + Vite PWA + CI baru).
3. Lanjut slice `catalog` → `recipe` → `sales` → `reporting` lewat `/slice` (satu slice per sesi).
4. Setelah build pertama: review bareng pemilik, lalu discovery/wawancara (P2).
5. Verifikasi `.devcontainer` di Codespace (sisa P0) saat scaffold TS sudah ada.

## Keputusan terbuka

- ~~Repo privat/publik~~ → **publik** (2026-12-22)
- ~~Bentuk MVP~~ → **satu aplikasi role-based** (kasir PWA dulu) (2026-12-22)
- ~~Stack~~ → **TypeScript: NestJS + React/Vite PWA + Postgres + Drizzle** (ADR-0005)
- ~~Multi-tenant~~ → shared DB + `outlet_id` sejak awal (2026-12-22)
- ~~Offline~~ → antrean transaksi offline (2026-12-22)
- Mekanisme token auth detail (sebelum slice auth)
- Target deploy & biaya bulanan (ditunda)
- Harga jual & model paket (belum dikunci)
