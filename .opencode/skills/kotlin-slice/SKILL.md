---
name: Kotlin slice
description: Resep menambah satu vertical slice di modul Spring Boot Kotlin (migrasi, entity, repository, service, controller, test) dengan konvensi proyek ini.
---

# Kotlin slice

Satu slice = satu perilaku yang bisa didemokan, dari database sampai endpoint.

## Urutan kerja

1. **Migrasi** — `src/main/resources/db/migration/V{n}__{snake_case}.sql`
2. **Entity** — `id.racik.<modul>.domain`
3. **Repository** — `id.racik.<modul>.infrastructure` (Spring Data JPA interface)
4. **Service** — `id.racik.<modul>.application`, logika bisnis di sini
5. **DTO + Controller** — `id.racik.<modul>.api`
6. **Test** — unit untuk domain, slice test untuk controller

## Konvensi

- Paket per modul, bukan per layer global: `catalog`, `recipe`, `sales`, `reporting`.
- Entity JPA: `internal` bila memungkinkan, tidak pernah dipakai sebagai tipe balikan controller.
- DTO: `data class` dengan `@field:NotNull`, `@field:Positive` bila perlu.
- Service: fungsi publik kecil yang menerima dan mengembalikan tipe domain/DTO, bukan `Map`.
- Uang dan kuantitas: `BigDecimal`, skala 4, `RoundingMode.HALF_UP` eksplisit.
- Waktu: `Instant`, kolom `TIMESTAMPTZ`.
- Jangan memakai `!!`. Gunakan `?: throw DomainException(...)`.

## Test minimum per slice

| Jenis | Lokasi | Isi |
|---|---|---|
| Unit | `src/test/kotlin/id/racik/<modul>/` | aturan bisnis, kasus batas, pembulatan |
| Slice | `src/test/kotlin/id/racik/<modul>/api/` | status HTTP, validasi, bentuk error |

## Selesai bila

- Migrasi bisa dijalankan dari database kosong
- Test lulus di CI
- `docs/04-api-contract.md` diperbarui untuk endpoint baru
