# 05 — Architecture Decision Records

Setiap keputusan yang tidak jelas dengan sendirinya dicatat di sini. Format: satu file per keputusan, `NNNN-judul-singkat.md`.

## Daftar

| ADR | Judul | Status |
|---|---|---|
| [0001](0001-record-architecture-decisions.md) | Mencatat keputusan arsitektur | accepted |
| [0002](0002-modular-monolith.md) | Modular monolith, bukan microservices | accepted |
| 0003 | Metode biaya: moving weighted average | proposed |
| 0004 | Perhitungan konsumsi stok saat transaksi | proposed |

## Template

```markdown
# NNNN — Judul keputusan

- Status: proposed | accepted | superseded by ADR-XXXX
- Tanggal: YYYY-MM-DD
- Konteks: satu paragraf

## Keputusan
Satu paragraf, kalimat aktif.

## Alternatif yang ditolak
| Alternatif | Kenapa ditolak |
|---|---|

## Konsekuensi
- Positif:
- Negatif:
- Yang harus dipantau:
```
