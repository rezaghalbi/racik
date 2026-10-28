# Observability

Belum dikonfigurasi. Disiapkan untuk fase platform.

Target minimum:

- **Metrics** — request rate, error rate, p95 latency, DB connection pool
- **Logs** — JSON terstruktur dan selalu membawa `traceId`
- **Traces** — OpenTelemetry, satu sampel alur penjualan end-to-end
- **Dashboard** — satu halaman per layanan
- **Alert** — API down, error rate di atas 5 persen, p95 di atas 1 detik

## Aturan

Setiap alert harus punya tindakan di `docs/06-runbook.md`. Alert tanpa runbook adalah noise.
