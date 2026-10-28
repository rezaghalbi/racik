---
description: Diagnosis kegagalan CI dan usulkan patch minimal
agent: build
---

Diagnosis CI untuk proyek ini. Run id (opsional): **$ARGUMENTS**

Langkah:

1. Ikuti `.opencode/skills/ci-triage/SKILL.md`.
2. Ambil bukti dari GitHub, jangan menebak:
   - `gh run list --limit 5` bila run id tidak diberikan, pilih yang gagal terbaru.
   - `gh run view <run-id> --log-failed`
3. Sebutkan: langkah yang gagal, baris log yang menjadi bukti, dan penyebab paling mungkin.
4. Usulkan patch **minimal** dan jelaskan kenapa itu memperbaiki akar masalah.
5. Tunggu persetujuan sebelum mengubah file.

Dilarang: menghapus test, menonaktifkan test, atau menambah `continue-on-error` untuk membuat CI hijau.
Jangan push. Push dilakukan oleh saya setelah saya periksa.
