# 05 — Architecture Decision Records

Setiap keputusan yang tidak jelas dengan sendirinya dicatat di sini. Format: satu file per keputusan, `NNNN-judul-singkat.md`.

## Daftar

| ADR | Judul | Status |
|---|---|---|
| [0001](0001-record-architecture-decisions.md) | Mencatat keputusan arsitektur | accepted |
| [0002](0002-modular-monolith.md) | Modular monolith, bukan microservices | accepted |
| [0003](0003-moving-weighted-average.md) | Metode biaya: moving weighted average | accepted |
| [0004](0004-stock-consumption-at-sale.md) | Konsumsi stok saat transaksi (sinkron, FEFO) | accepted |
| [0005](0005-typescript-fullstack.md) | Stack TypeScript full-stack: NestJS + React/Vite PWA | accepted |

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
