---
description: Perbarui rencana fase Racik di docs/07-plan.md
---

Rencana untuk: **$ARGUMENTS**

Jangan menulis kode. Baca `AGENTS.md`, `docs/01-discovery.md`, `docs/02-scope.md`, `docs/03-domain-model.md`, `docs/04-api-contract.md`, `docs/07-plan.md` (kalau ada), dan `git log --oneline -5`.

Tulis/perbarui `docs/07-plan.md`:

- **Tujuan** + **Definition of done** (ambil dari `docs/02-scope.md`).
- **Gerbang**: discovery selesai → scope lock → keputusan teknis (ADR) → repo remote & CI hijau. Jangan menaruh slice domain sebelum gerbang lolos.
- **Tabel fase** — `# | isi | file disentuh | verifikasi | ukuran | status`.
  - File konkret: `src/main/kotlin/id/racik/<modul>/...`, `src/main/resources/db/migration/V{n}__{snake_case}.sql`, `docs/...`.
  - Verifikasi nyata hanya lewat GitHub Actions (`gh run list`, `gh run watch <id> --exit-status`) atau Codespaces; mesin lokal tidak punya JDK/Gradle/Docker.
  - Maks 6 fase; tiap fase = satu slice yang bisa didemokan sendiri.
- **Next action** (satu langkah konkret) + **Keputusan terbuka**.

Perbarui tanpa menghapus riwayat fase selesai. Jangan mulai implementasi; tunggu persetujuan user.
