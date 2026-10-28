---
description: Review perubahan belum di-commit terhadap aturan proyek
agent: build
---

Review perubahan yang belum di-commit.

Langkah:

1. Lihat diff dengan `git diff` dan `git status`.
2. Bandingkan terhadap `AGENTS.md` dan `docs/03-domain-model.md`.
3. Laporkan temuan dalam tiga kelompok:
   - **Blocker** — melanggar aturan keras (uang pakai `Double`, migrasi diubah, modul saling memanggil repository, test dihapus)
   - **Sebaiknya** — desain yang menyulitkan nanti
   - **Nitpick** — gaya penamaan, format
4. Sertakan `path:line` untuk setiap temuan. Tanpa itu, temuan dianggap tidak valid.
5. Jangan mengubah file. Cukup laporkan.

Jika tidak ada temuan, katakan "tidak ada temuan" — jangan mengarang masalah agar terlihat teliti.
