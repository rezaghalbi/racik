---
description: Tambah satu vertical slice (migrasi, schema, repository, service, controller, test)
agent: build
---

Kita menambah satu vertical slice: **$ARGUMENTS**

Ikuti urutan ini tanpa melewati langkah:

1. Baca `AGENTS.md` dan `docs/02-scope.md`. Jika fitur ini tidak ada di scope, **berhenti** dan tanyakan apakah scope perlu diubah lebih dulu.
2. Tulis rencana maksimal 8 baris: file yang akan disentuh, migrasi, dan test.
3. **Tunggu persetujuan.** Jangan menulis atau mengubah file sebelum saya setuju.
4. Implementasi berurutan: migrasi → schema Drizzle → repository → service → DTO/controller → test.
   Ikuti `.opencode/skills/typescript-slice/SKILL.md` dan `.opencode/skills/sql-migration/SKILL.md`.
5. Setelah selesai, tampilkan: daftar file, ringkasan perilaku, dan satu perintah untuk memverifikasi.
6. Minta saya menjelaskan slice ini dalam 3 kalimat. Jika penjelasan saya tidak lengkap, jelaskan ulang bagian yang terlewat.
7. **Berhenti.** Jangan melanjutkan ke slice berikutnya tanpa diminta.

Logika yang menentukan pemahaman (perhitungan biaya, konversi satuan, FEFO) tidak ditulis oleh kamu — tunjukkan kerangka dan biarkan saya mengisinya, lalu koreksi.
