---
description: Update docs/08-status.md dan status di AGENTS.md agar sesi berikutnya bisa lanjut
---

1. Kumpulkan bukti: `git status --short`, `git log --oneline -5`, dan output verifikasi yang benar-benar terlihat di sesi ini (`gh run`, CI, test).
2. Tulis/perbarui `docs/08-status.md`:
   - **Terakhir diperbarui**: YYYY-MM-DD
   - **Selesai** — hanya yang ada bukti (commit / CI / command output)
   - **Sedang dikerjakan / menunggu review**
   - **Next step** — maksimal 3, spesifik, berurutan
   - **Keputusan terbuka**
   - **Jebakan** — mis. mesin lokal tanpa JDK/Docker; verifikasi lewat CI/Codespaces
3. Sinkronkan checklist `## Status sekarang` di `AGENTS.md` bila ada perubahan.
4. Jangan commit/push kecuali diminta. Akhiri 3 baris: status, bukti, next step.
