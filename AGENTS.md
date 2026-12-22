# AGENTS.md — Racik

F&B point-of-sale dengan **costing engine berbasis resep**. Produk nyata, bukan proyek latihan.
Target pengguna: kafe/warung kecil di Indonesia, 30–300 transaksi/hari, satu outlet.

## Stack (jangan diganti tanpa ADR)

| Bagian | Versi |
|---|---|
| Kotlin | 2.3.21 |
| Spring Boot | 4.1.2 |
| Java | 21 (toolchain) |
| Gradle | 9.8.2 (wrapper) |
| PostgreSQL | 17 |
| Flyway | via `spring-boot-starter-flyway` |
| Test | JUnit 5 + `kotlin-test`; H2 sementara, Testcontainers menyusul |

Catatan: Boot 4 memakai nama starter baru (`spring-boot-starter-webmvc`, bukan `-web`).

## Perintah (cloud-only)

**Dilarang menjalankan Docker, Gradle, compile, build, atau test di mesin lokal.** Semua eksekusi lewat GitHub Actions (CI) atau Codespaces.

```bash
# dari lokal — hanya untuk memantau CI
gh run list --limit 5 && gh run watch <id> --exit-status
gh run view <id> --log-failed

# di Codespaces (cloud) saja
make up && make run      # postgres + adminer, bootRun
make test && make build  # ./gradlew test / build
```

Verifikasi nyata hanya lewat CI atau Codespaces. Jangan pernah mengklaim "sudah jalan" tanpa bukti dari keduanya.

## Layout

```
src/main/kotlin/id/racik/    kode aplikasi
src/main/resources/db/migration/  Flyway
src/test/kotlin/id/racik/    test
docs/                        discovery, scope, domain, ADR, runbook, plan, status
platform/                    compose, Dockerfile, terraform, observability
```

## Aturan arsitektur

- **Modular monolith.** Modul: `catalog`, `recipe`, `sales`, `reporting`. Satu arah dependensi:
  `sales → recipe → catalog`. `reporting` boleh membaca semua, tidak boleh dipanggil balik.
- Antar modul hanya lewat antarmuka publik. **Dilarang** memanggil repository modul lain.
- Tanpa microservices, tanpa message broker, sampai ada ADR yang menyatakan sebaliknya.
- Tidak ada multi-outlet dan tidak ada offline mode di MVP.

## Aturan kode

- Uang dan biaya: `BigDecimal` dengan skala eksplisit. **Dilarang** `Double`/`Float` untuk uang.
- ID: `UUID`. Waktu: `Instant` (UTC) di domain, `TIMESTAMPTZ` di database.
- Entity JPA tidak pernah keluar dari layer service; gunakan DTO di controller.
- Validasi input di controller (`@Valid`), aturan bisnis di domain.
- Error memakai format di `docs/04-api-contract.md`, bukan stack trace.
- Nama kelas/fungsi menjelaskan niat, bukan tipe (`calculateMenuCost`, bukan `processData`).

## Aturan database

- Semua perubahan skema lewat `V{n}__{snake_case}.sql`. Migrasi yang sudah pernah dijalankan
  **tidak boleh diubah**.
- Forward-only: tidak ada `DROP` destruktif tanpa ADR dan backup.
- Kolom uang: `NUMERIC(19,4)`. Kuantitas: `NUMERIC(19,4)`. Jangan pakai `FLOAT`.

## Aturan test

- Setiap slice berakhir dengan test yang menjelaskan perilaku, bukan mengejar coverage.
- Logika domain (konversi satuan, HPP, FEFO) wajib punya unit test termasuk kasus pembulatan.
- Test integrasi memakai Postgres asli setelah migrasi domain pertama ada.

## Aturan dokumen

Tulis ADR di `docs/05-adr/` bila keputusan: mengubah stack, memilih algoritma biaya,
memisahkan modul menjadi service, atau mengubah format API. Perbarui indeks di `docs/05-adr/README.md`.

## Kontrak kerja dengan pemilik proyek

1. **Jelaskan sebelum menulis.** Sebut masalah, pilihan, dan alasan pilihan itu. Tunggu persetujuan.
2. **Satu slice per sesi.** Berhenti di batas slice; jangan lanjut tanpa diminta.
3. **Bagian yang menentukan pemahaman diketik pemilik**, bukan agent: konversi satuan, HPP,
   FEFO, dan aturan pembulatan. Agent menjelaskan dan mengoreksi.
4. **Jangan menambah dependency** tanpa bertanya lebih dulu.
5. **Akhir sesi:** minta pemilik menjelaskan slice itu dalam 3 kalimat. Kalau tidak bisa,
   mundur dan jelaskan ulang — jangan lanjut.
6. Jangan menulis kode yang tidak bisa dipertanggungjawabkan pemiliknya di wawancara.

## Workflow

- Command global: `/brainstorm`, `/spec`, `/design-brief`, `/plan`, `/handover`, `/adr`.
- Command lokal: `/slice`, `/review`, `/adr`, `/ci`, `/plan` (→ `docs/07-plan.md`), `/handover` (→ `docs/08-status.md`).
- Rencana & status: `docs/07-plan.md` dan `docs/08-status.md`. Perbarui di akhir sesi.
- Jangan lompati gerbang di `docs/07-plan.md`: tidak ada slice domain sebelum discovery & scope lock.

## Efisiensi

- Cari dengan `grep`/`glob` sebelum membaca file. Jangan baca file besar untuk 5 baris.
- Jangan mengulang isi dokumen di jawaban; tunjuk path-nya.
- Jangan membuat scaffolding spekulatif. Bangun hanya yang ada di `docs/02-scope.md`.

## Status sekarang

- [x] Scaffold, CI, dokumentasi awal
- [x] `.devcontainer` untuk Codespaces (dibuat 2026-12-22; verifikasi di Codespace belum)
- [ ] Discovery 5 pelaku F&B (`docs/01-discovery.md`)
- [ ] Scope final (`docs/02-scope.md`)

## Pertanyaan yang belum diputuskan

Repo privat/publik · multi-tenant sejak awal atau belum · frontend · auth · target deploy.
Jangan mengasumsikan jawabannya; tanyakan.
