# Terraform

Infrastruktur belum dibuat. Folder ini disiapkan untuk fase platform (minggu 7).

Rencana isi:

| File | Isi |
|---|---|
| `main.tf` | provider, VPS/managed Postgres, firewall |
| `variables.tf` | region, ukuran instance, nama domain |
| `outputs.tf` | IP publik, connection string |
| `backend.tf` | remote state |

Aturan: seluruh resource harus bisa dibuat dan dihapus ulang dari nol dengan satu perintah. Bila tidak bisa, berarti belum selesai.
