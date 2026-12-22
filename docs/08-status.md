# 08 — Status

> Terakhir diperbarui: 2026-12-22 (sesi setup workflow)
> Rencana: `docs/07-plan.md`

## Selesai (berbukti)

- Scaffold Spring Boot 4 + Flyway + CI — commit `c2eecd0`; konfigurasi agent/command/skill — commit `3167797`.
- Dokumen awal `docs/00-glossary.md` … `docs/06-runbook.md`, ADR-0001–0002.
- Sesi ini: 6 command global (`brainstorm`, `spec`, `design-brief`, `plan`, `handover`, `adr`), 2 command lokal (`plan`, `handover`), `.devcontainer/devcontainer.json`, `docs/07-plan.md`, `docs/08-status.md` — commit terakhir `main` (lihat `git log --oneline -1`).
- Repo publik: https://github.com/rezaghalbi/racik — `main` hijau di GitHub Actions (run `51056728561`, 2026-12-22).
- `docs/riset/2026-11-riset-pasar.md` sudah di-commit.

## Sedang dikerjakan / menunggu review

- Verifikasi `.devcontainer` di Codespace (sisa P0); CI sudah hijau.

## Next step

1. Buka Codespace → `./gradlew build` → verifikasi `.devcontainer`.
2. Isi `docs/01-discovery.md` (5 wawancara) atau lanjut ke ADR-0003/0004.
3. Setelah gate lolos: mulai slice `catalog` lewat `/slice`.

## Keputusan terbuka

- ~~Repo privat/publik~~ → **publik** (`github.com/rezaghalbi/racik`, 2026-12-22).
- Multi-tenant; frontend; auth; target deploy (lihat `AGENTS.md`).
- ADR-0003 (metode biaya) & ADR-0004 (konsumsi stok saat transaksi) masih `proposed`.

## Jebakan

- Cloud-first: tidak ada Docker/compile di lokal → verifikasi hanya CI/Codespaces.
- MCP Supabase global sudah dinonaktifkan; konfigurasi project-scoped ada di `JogjaComerce/opencode.json`.
- API key provider masih plaintext di `~/.config/opencode/opencode.json` — dirapikan nanti.
