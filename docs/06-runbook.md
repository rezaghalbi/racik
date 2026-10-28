# 06 — Runbook

> Isi bagian ini saat deployment pertama kali dilakukan. Runbook yang ditulis sebelum ada sistem nyata hanya fiksi.

## Ringkasan layanan

| Item | Nilai |
|---|---|
| Nama layanan | racik-api |
| Lingkungan | dev / prod |
| URL | _belum ada_ |
| Pemilik | Fahreza Ghalbi Sekhan |
| Database | PostgreSQL 17 |

## Deploy

```bash
# langkah demi langkah, dari commit sampai live
```

**Kriteria sukses deploy:** `/actuator/health` mengembalikan `UP` dan smoke test `/api/v1/info` merespons 200.

## Rollback

```bash
# perintah rollback + cara memverifikasi
```

**Kapan rollback:** error rate > 5% selama 5 menit, atau endpoint inti tidak merespons.

## Alert

| Alert | Ambang | Tindakan |
|---|---|---|
| API down | health check gagal 2x berturut | cek log, restart, rollback bila perlu |
| Error rate tinggi | > 5% selama 5 menit | cek trace terakhir, rollback |
| Latensi tinggi | p95 > 1s selama 10 menit | cek query lambat, koneksi DB |

## Insiden

| Tanggal | Dampak | Akar masalah | Perbaikan | Pencegahan |
|---|---|---|---|---|
| | | | | |

## SLO

| Metrik | Target |
|---|---|
| Availability | 99.5% per bulan |
| p95 latency | < 200 ms |
| Error budget | 3.6 jam/bulan |
