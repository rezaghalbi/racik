# 07 — Rencana kerja

> Terakhir diperbarui: 2026-12-22
> Acuan: `docs/01-discovery.md`, `docs/02-scope.md`, `AGENTS.md`

## Tujuan

Racik MVP dipakai satu outlet nyata: HPP per menu (moving weighted average), batch FEFO, pengurangan stok otomatis saat penjualan, dan laporan laba kotor harian.

## Definition of done (MVP)

Disalin dari `docs/02-scope.md` — ubah di sana dulu kalau berubah:

- [ ] Discovery terdokumentasi dengan minimal 3 sinyal konsisten
- [ ] Domain model dan state transitions terdokumentasi
- [ ] Costing engine punya unit test, termasuk kasus pembulatan
- [ ] Deployed dengan CI/CD, Terraform, dan runbook
- [ ] Satu outlet nyata memakai, minimal satu minggu

## Gerbang

| Gate | Syarat | Status |
|---|---|---|
| G1 — Discovery | 5 wawancara tercatat di `docs/01-discovery.md`; keputusan Proceed/Pivot/Stop | ⏳ pemilik |
| G2 — Scope lock | `docs/02-scope.md` berstatus final; pertanyaan terbuka dijawab | ⏳ |
| G3 — Keputusan teknis | ADR-0003 (metode biaya) & ADR-0004 (konsumsi stok saat transaksi) accepted; frontend, auth, deploy diputuskan | ⏳ |
| G4 — Verifikasi | Repo punya remote GitHub; `main` hijau di GitHub Actions | ✅ 2026-12-22 (run `51056728561`) |

Aturan: **tidak ada slice domain sebelum G1–G2 lolos.** Fase 0–2 boleh jalan sekarang.

**Cloud-first:** tidak ada Docker, Gradle, compile, build, atau test di mesin lokal. Semua eksekusi lewat GitHub Actions (CI) atau Codespaces (interaktif). Mesin lokal hanya untuk menulis kode, `git`, `gh`, dan perintah ringan.

## Fase

| # | Isi | File disentuh | Verifikasi | Ukuran | Status |
|---|---|---|---|---|---|
| P0 | `.devcontainer` untuk Codespaces + remote GitHub + CI hijau | `.devcontainer/devcontainer.json`, `README.md`, `.github/workflows/ci.yml` | `gh run watch <id> --exit-status`; `./gradlew build` di Codespace | S | doing (remote + CI ✅; Codespace belum) |
| P1 | Discovery 5 pelaku F&B (pemilik) + rapikan temuan; scope lock | `docs/01-discovery.md`, `docs/02-scope.md` | review pemilik; sinyal hijau ≥ 3 dari 5 | S | blocked (G1) |
| P2 | Putuskan ADR-0003 & 0004; jawab pertanyaan frontend/auth/deploy | `docs/05-adr/0003-*.md`, `docs/05-adr/0004-*.md`, `AGENTS.md` | review pemilik | S | todo |
| P3 | Slice `catalog`: ingredient, purchase unit, unit conversion | `V2__catalog_*.sql`, `src/main/kotlin/id/racik/catalog/**`, test | CI hijau: `./gradlew build` | M | blocked (G1/G2) |
| P4 | Slice `recipe`: BOM, yield, HPP moving average + unit test pembulatan | `V3__recipe_*.sql`, `src/main/kotlin/id/racik/recipe/**`, test | CI hijau + test pembulatan | L | blocked |
| P5 | Slice `sales`: sale, FEFO deduction, stock movement; lalu `reporting` laba kotor harian | `V4__sales_*.sql`, `src/main/kotlin/id/racik/sales/**`, `reporting/**` | CI hijau + integration test | L | blocked |

## Risiko & rollback

- Cloud-first: tidak ada Docker/Gradle/build di lokal → semua verifikasi lewat CI/Codespaces; jangan klaim "jalan" tanpa output CI.
- Discovery bisa membatalkan premis (lihat `docs/riset/2026-11-riset-pasar.md`): kalau hasilnya Pivot, tinjau ulang ADR-0002 bila arah arsitektur berubah.
- Rollback: migrasi forward-only; perubahan skema dibalik dengan migrasi baru, bukan dengan mengedit migrasi lama.

## Next action

1. Buka Codespace → `./gradlew build` → verifikasi `.devcontainer` (sisa P0).
2. Isi `docs/01-discovery.md` (5 wawancara) atau lanjut ADR-0003/0004 (P1/P2).
3. Setelah gate lolos: mulai slice `catalog` (P3) via `/slice`.

## Keputusan terbuka

- Repo privat atau publik
- Multi-tenant sejak awal atau belum
- Frontend (web/PWA/Android)
- Auth & target deploy
