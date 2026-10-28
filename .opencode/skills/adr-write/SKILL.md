---
name: ADR write
description: Cara menulis Architecture Decision Record di docs/05-adr dengan format proyek ini.
---

# ADR write

## Kapan wajib

- Mengubah stack, versi major, atau dependency inti
- Memilih algoritma bisnis (metode biaya, alokasi, pembulatan)
- Memisahkan atau menggabungkan modul
- Mengubah format API atau skema yang sudah dipakai

## Kapan tidak perlu

- Rename, refactor tanpa perubahan perilaku, perbaikan bug
- Hal yang sudah jelas dari kode dan tidak punya alternatif wajar

## Format

```markdown
# NNNN — Judul keputusan

- Status: proposed | accepted | superseded by ADR-XXXX
- Tanggal: YYYY-MM-DD

## Konteks
Fakta yang memaksa keputusan. Tanpa opini.

## Keputusan
Satu paragraf, kalimat aktif.

## Alternatif yang ditolak
| Alternatif | Kenapa ditolak |

## Konsekuensi
- Positif:
- Negatif:
- Dipantau:
```

## Aturan

- Nomor berurutan, empat digit, `0003-cost-method.md`.
- Alternatif yang ditolak **wajib** minimal dua. ADR tanpa alternatif berarti keputusannya belum dipikirkan.
- Perbarui tabel indeks di `docs/05-adr/README.md`.
- ADR yang tidak berlaku lagi diberi status `superseded`, bukan dihapus.
