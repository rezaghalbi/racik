---
name: CI triage
description: Cara membaca kegagalan GitHub Actions untuk proyek TypeScript/pnpm (NestJS + Vite) ini dan memperbaikinya tanpa menebak.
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
| `ERR_PNPM_NO_LOCKFILE` / frozen lockfile | Lockfile belum di-commit | CI memakai `pnpm install --no-frozen-lockfile`; commit lockfile bila sudah ada |
| `Cannot find module '@racik/api'` atau dependency hilang | Dependency belum ada di `package.json` workspace | Tambah dependency, minta izin dulu |
| `ERR_PNPM_WORKSPACE_PKG_NOT_FOUND` | Nama paket di filter Makefile/CI salah | Cek `name` di `apps/*/package.json` |
| `TS2307: Cannot find module` | Path/tsconfig salah atau file belum ada | Cek `extends`/`include` di tsconfig terkait |
| `TS experimentalDecorators` / metadata error | Decorator NestJS tidak aktif | Cek `experimentalDecorators` + `emitDecoratorMetadata` di `apps/api/tsconfig.json` |
| `Parameter decorator` / DI error saat test | SWC tidak mentransform decorator | Cek `unplugin-swc` di `apps/api/vitest.config.ts` (`legacyDecorator`, `decoratorMetadata`) |
| `ECONNREFUSED 127.0.0.1:5432` | Test butuh Postgres, CI belum menyediakan service | Tambah service Postgres di workflow atau jangan hubungkan DB saat test |
| `vite-plugin-pwa` / manifest error saat build | Versi plugin tidak cocok dengan Vite | Cek range versi di `apps/web/package.json` |
| Test hijau lokal, merah di CI | Beda timezone/locale | Set `TZ=UTC`, jangan bergantung pada waktu lokal |

## Aturan

1. Perbaiki akar masalah. **Dilarang** menghapus atau menonaktifkan test agar hijau.
2. Satu perbaikan per commit; jangan mencampur refactor.
3. Setelah push, tunggu run selesai dan baca hasilnya. Jangan mengklaim hijau tanpa run ID.
4. Bila gagal dua kali dengan dugaan yang sama, berhenti dan minta review desain.
