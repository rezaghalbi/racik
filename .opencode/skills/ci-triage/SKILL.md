---
name: CI triage
description: Cara membaca kegagalan GitHub Actions untuk proyek Gradle/Kotlin ini dan memperbaikinya tanpa menebak.
---

# CI triage

## Ambil bukti dulu

```bash
gh run list --branch main --limit 5
gh run view <run-id> --log-failed
```

Jangan mendiagnosis dari ingatan. Selalu dari log run yang gagal.

## Kegagalan yang sering terjadi

| Gejala di log | Penyebab | Perbaikan |
|---|---|---|
| `Unresolved reference` | Dependency belum ada di `build.gradle.kts` | Tambah dependency, minta izin dulu |
| `Could not find org.springframework.boot:spring-boot-starter-web` | Boot 4 memakai `-webmvc` | Ganti nama starter |
| `Unsupported class file major version` | Toolchain tidak sesuai | Cek `java.toolchain` = 21 |
| `Schema-validation: missing table` | `ddl-auto: validate` dengan migrasi belum jalan | Tambah migrasi atau service Postgres di CI |
| `Connection refused` ke database | Test butuh DB, CI tidak menyediakan | Tambah service Postgres atau profile test |
| Test hijau lokal, merah di CI | Beda timezone/locale | Set `TZ=UTC`, jangan bergantung pada waktu lokal |

## Aturan

1. Perbaiki akar masalah. **Dilarang** menghapus atau menonaktifkan test agar hijau.
2. Satu perbaikan per commit; jangan mencampur refactor.
3. Setelah push, tunggu run selesai dan baca hasilnya. Jangan mengklaim hijau tanpa run ID.
4. Bila gagal dua kali dengan dugaan yang sama, berhenti dan minta review desain.
