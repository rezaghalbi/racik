# 08 — Status

> Terakhir diperbarui: 2026-12-22 (sesi setup workflow)
> Rencana: `docs/07-plan.md`

## Selesai (berbukti)

- Scaffold Spring Boot 4 + Flyway + CI — commit `c2eecd0`; konfigurasi agent/command/skill — commit `3167797`.
- Dokumen awal `docs/00-glossary.md` … `docs/06-runbook.md`, ADR-0001–0002.
- Sesi ini: 6 command global (`brainstorm`, `spec`, `design-brief`, `plan`, `handover`, `adr`), 2 command lokal (`plan`, `handover`), `.devcontainer/devcontainer.json`, `docs/07-plan.md`, `docs/08-status.md` — commit terakhir `main` (lihat `git log --oneline -1`).

## Sedang dikerjakan / menunggu review

- Verifikasi `.devcontainer` di Codespace dan CI yang hijau (P0).
- `docs/riset/` masih untracked.

## Next step

1. Putuskan repo privat/publik → buat remote GitHub → push `main`.
2. Verifikasi di Codespaces: `./gradlew build`; lalu cek `gh run list`.
3. Isi `docs/01-discovery.md` (5 wawancara) atau lanjut ke ADR-0003/0004.

## Keputusan terbuka

- Repo privat/publik; multi-tenant; frontend; auth; target deploy (lihat `AGENTS.md`).
- ADR-0003 (metode biaya) & ADR-0004 (konsumsi stok saat transaksi) masih `proposed`.

## Jebakan

- Mesin lokal tidak punya JDK, Gradle, atau Docker → verifikasi hanya CI/Codespaces.
- MCP Supabase global sudah dinonaktifkan; konfigurasi project-scoped ada di `JogjaComerce/opencode.json`.
- API key provider masih plaintext di `~/.config/opencode/opencode.json` — dirapikan nanti.
