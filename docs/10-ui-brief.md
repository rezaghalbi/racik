# 10 — Brief desain UI & prompt mockup

> Status: draf untuk review pemilik (2026-12-22). Belum menjadi keputusan desain final.
> Dasar: `docs/09-ux-flows.md`, `docs/02-scope.md`, `docs/03-domain-model.md`, `docs/riset/2026-12-kompetitor-ux.md`, `docs/07-plan.md`.
> Isi: satu arah visual (token warna/tipe/spacing) + 6 prompt image generator (A, B, C1, C2, D, E) + negative prompt + cara pakai.
> Prompt memakai bahasa Inggris; narasi bahasa Indonesia. Prompt di `A`–`E` berdiri sendiri (tidak saling merujuk).

---

## 1. Arah visual yang direkomendasikan — "Krem Hangat"

Bersih tapi hangat: kanvas krem seperti kertas nota, kartu putih, teks cokelat espresso, satu aksen terakota oranye yang berani untuk aksi utama. Terasa seperti warung/kafe modern, bukan dasbor korporat biru-abu. **Tema utama: light.** Dark mode tidak masuk MVP; token di bawah sengaja dibuat agar nanti bisa dipetakan ke dark tanpa mengubah arti warna.

**Light dipilih** karena layar kasir dipakai di dekat jendela/pintu warung (silau), dicetak/dibandingkan dengan struk kertas, dan pemilik sering memakainya sambil melayani — kontras gelap-di-terang paling aman di tablet murah.

### Palet warna

| Token | Hex | Pemakaian |
|---|---|---|
| `canvas` | `#F7F2EA` | latar semua layar (krem hangat) |
| `surface` | `#FFFFFF` | kartu, sheet, bar keranjang |
| `ink` | `#241C16` | teks utama, angka, judul (espresso) |
| `ink-muted` | `#7A6A5E` | label, caption, placeholder |
| `hairline` | `#E7DDD1` | border 1px kartu, pemisah baris |
| `accent` | `#C4471A` | aksi utama (Bayar, Selesai, Buka Shift), chip aktif, harga; teks putih di atasnya (±4,9:1) |
| `accent-pressed` | `#A63A14` | state tekan |
| `accent-tint` | `#FBEAE2` | latar chip/tile ikon terpilih |
| `positive` | `#1F7A5A` | Online, laba kotor, kembalian, margin; teks di atas `positive-tint` (±4,7:1) |
| `positive-tint` | `#E7F4EE` | latar baris kembalian / kartu laba kotor |
| `warning` | `#9A5B00` | "Menunggu sinkron", Offline, peringatan stok (>4,5:1 di putih) |
| `warning-tint` | `#FDF1DC` | latar pill "Menunggu sinkron" |
| `danger` | `#C0392B` | selisih kurang, error |
| `danger-tint` | `#FBE9E5` | latar baris selisih kurang |

Aturan: warna aksen dipakai hemat (1 tombol utama per layar, chip aktif, harga). Tidak ada gradien dekoratif, tidak ada glassmorphism, tidak ada bayangan tebal.

### Tipografi

| Peran | Font | Bobot | Ukuran (tablet / HP) |
|---|---|---|---|
| Judul layar, judul sheet | **Bricolage Grotesque** | 800 (ExtraBold) | 28–32 / 24–26 px |
| Nama menu, tombol | **Plus Jakarta Sans** | 700 | 16–18 / 15–16 px |
| Total, angka besar | Plus Jakarta Sans, tabular | 800 | 24–28 / 22–24 px |
| Body, label baris | Plus Jakarta Sans | 500 | 14–15 / 14 px |
| Caption, header tabel | Plus Jakarta Sans | 600, muted | 12–13 px |

Alasan: Plus Jakarta Sans (karya Tokotype, dirancang untuk Jakarta) memberi rasa lokal + angka Rupiah yang jelas; Bricolage Grotesque memberi karakter hangat pada judul tanpa jadi serif. Keduanya sans-serif modern, tersedia gratis. Fallback sistem: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.

### Radius, spacing, elevasi, ikon

- **Radius**: chip `999px` (pill) · input & tombol `14–16px` · kartu `20px` · bottom sheet `28px` (atas saja) · tile ikon `16px` · foto/thumbnail `12px`.
- **Skala spacing (px)**: `4 · 8 · 12 · 16 · 24 · 32 · 48`. Padding layar 24 (tablet) / 16 (HP); jarak antar kartu 16 / 12.
- **Elevasi**: `0` = hairline `#E7DDD1` (default kartu); `1` = `0 1px 2px rgba(36,28,22,.06)`; `2` = bar keranjang `0 -8px 24px rgba(36,28,22,.08)`; `3` = sheet `0 -16px 48px rgba(36,28,22,.18)`. Tidak lebih dari itu.
- **Ikon**: garis (line), stroke 2px, ujung & sambungan membulat, grid 24px, ukuran 20–24px (Lucide/Phosphor setara). Ikon menu boleh generik per kategori (cangkir, gelas, ayam, wajan, pisang) atau tile huruf inisial; tidak ada emoji berwarna.
- **Gaya chip/tombol**: chip pill 40px (HP 36px); tombol utama 56px tinggi, teks putih; tombol sekunder outline hairline; hit target minimum 48dp.

### Density

| | Tablet 10" landscape (≈1280×800 dp) | HP portrait (≈390×844 dp) |
|---|---|---|
| Top bar | 64px | 56px |
| Baris cari | 52px | 48px |
| Chip kategori | 40px, satu baris | 36px, scroll horizontal |
| Grid menu | **4 kolom**, kartu ≥ 168px, gap 16 | **2 kolom**, kartu ≥ 132px, gap 12 |
| Bar keranjang bawah | 88px, info item + total + tombol Bayar | 76px, jumlah item + total + Bayar |
| Sheet | lebar maks 520px, tengah | lebar penuh, sheet 80–88% tinggi, sudut atas 28px |

Kartu menu: nama (2 baris maks) di atas, harga bold terakota di bawah, ikon garis kecil di kiri atas/kanan atas. Tidak menampilkan HPP/margin di kartu maupun grid — HPP & margin hanya di detail menu/resep.

### Asumsi yang bisa diganti pemilik

- Nama outlet contoh: **"Kopi Racik"**; nama kasir contoh: **"Sari"**; tanggal contoh: **"Selasa, 22 Des 2026"**.
- Aksen utama terakota `#C4471A` (alternatif: hijau daun `#1F6B4F` bila ingin lebih "segar"; cukup ganti satu token).
- Font Bricolage Grotesque + Plus Jakarta Sans (alternatif: Sora/Manrope + Plus Jakarta Sans).
- Mockup D (detail menu) ditempatkan di tablet landscape; bisa dipindah ke HP portrait dengan menumpuk kartu.
- Angka contoh penjualan/laporan bersifat ilustratif (sudah dicek konsisten secara aritmetika).

---

## 2. Prompt image generator

Catatan umum untuk semua prompt:
- Jalankan **satu prompt per gambar**, jangan digabung.
- Model teks-ke-gambar sering salah ketik label kecil. Lihat bagian 5 untuk opsi cadangan (teks minimal, atau "no text" lalu tempel label di editor).
- Semua harga memakai titik ribuan Indonesia: `Rp18.000`, `Rp40.000`, `Rp1.343.000`. Jangan pakai `$` atau koma desimal.

### A — Tablet 10" landscape: layar kasir utama (aspek 16:10)

```
Product UI mockup of a 10-inch Android tablet in landscape orientation, front-on flat view, thin dark bezel, floating on a soft warm cream studio backdrop (#F7F2EA) with a gentle drop shadow, no hand, no person. The screen shows an Indonesian F&B point-of-sale app called Racik, light theme, warm and friendly, not corporate. Canvas #F7F2EA, white cards #FFFFFF with 20px rounded corners and 1px #E7DDD1 hairline borders. Top bar: left bold outlet name "Kopi Racik"; right a small green dot #1F7A5A with "Online" and a small amber pill "Menunggu sinkron · 2" (#9A5B00 text on #FDF1DC); far right a small lock line icon. Below: rounded search field with magnifier line icon and placeholder "Cari menu", then a row of pill category chips: "Semua" (active, terracotta #C4471A fill, white text), "Kopi", "Non-Kopi", "Makanan" (white chips, #241C16 text, hairline border). Main area: a 4-column grid of 5 large white menu cards, each with a small thin line icon, bold #241C16 name and #C4471A price: "Kopi Susu" Rp18.000, "Es Teh" Rp8.000, "Ayam Geprek" Rp22.000, "Nasi Goreng" Rp20.000, "Pisang Goreng" Rp15.000. Sticky bottom cart bar, white, full width: left "2 item" with muted lines "Kopi Susu · Dingin ×1  Rp18.000" and "Ayam Geprek ×1  Rp22.000"; right large extra-bold total "Rp40.000" and a large terracotta #C4471A rounded button "Bayar" with white text. Typography: Bricolage Grotesque ExtraBold headings, Plus Jakarta Sans body and tabular numerals. 2px rounded line icons. Generous spacing, clear hierarchy, nothing overlapping. Flat, clean product UI design, high detail, 8k. Aspect ratio 16:10 landscape.
```

### B — HP portrait: sheet pembayaran tunai (aspek 9:16)

```
Product UI mockup of a modern Android phone in portrait orientation, thin black bezel, front-on flat view, floating on a warm cream studio backdrop (#F7F2EA) with soft shadow, no hand, no person. The screen shows a white bottom sheet over a dimmed cashier screen of an Indonesian F&B POS app, light theme. Behind the dim overlay the top bar reads "Kopi Racik" with a green dot "Online". The bottom sheet has 28px rounded top corners, ink #241C16: header row "Pembayaran" bold with a small X line icon; muted subtitle "2 item · Kopi Susu, Ayam Geprek"; huge extra-bold total "Rp40.000". Label "Metode bayar" above three pill tabs: "Tunai" (selected, #C4471A fill, white text), "QRIS", "Transfer" (white, #E7DDD1 border). Label "Uang diterima" above four rounded quick-amount buttons in one row: "Uang Pas", "20rb", "50rb" (selected, #FBEAE2 fill, #C4471A border and text), "100rb". Below: a white hairline row "Tunai" and bold "Rp50.000" with a small pencil line icon, and a mint row (#E7F4EE) reading "Kembalian" with "Rp10.000" in deep green #1F7A5A extra-bold. Bottom: full-width 56px tall terracotta #C4471A button "Selesai" with white bold text, 16px radius. Typography: Bricolage Grotesque ExtraBold headings, Plus Jakarta Sans body and tabular numerals. Thin 2px line icons, rounded corners, generous spacing, no keyboard, nothing overlapping. Flat, clean product UI design, high detail, 8k. Aspect ratio 9:16 portrait.
```

### C1 — HP portrait: buka shift (aspek 9:16)

```
Product UI mockup of a modern Android phone in portrait orientation, thin black bezel, front-on flat view, floating on a warm cream studio backdrop (#F7F2EA) with soft shadow, no hand, no person. The screen shows the "Buka Shift" screen of an Indonesian F&B POS app called Racik, light theme, canvas #F7F2EA. Top bar: left a back arrow line icon and bold outlet name "Kopi Racik"; right a small green dot #1F7A5A and "Online". Center content: a 64px rounded square in terracotta tint #FBEAE2 holding a terracotta #C4471A line icon of a cash drawer, then the title "Buka Shift" in Bricolage Grotesque ExtraBold and muted subtitle "Selasa, 22 Des 2026 · Kasir Sari". A white card (#FFFFFF, 20px radius, 1px #E7DDD1 border) contains the label "Modal awal tunai", a large extra-bold amount "Rp200.000" in tabular numerals with a small pencil line icon on the right, and muted helper text "Isi 0 jika laci kas kosong". Below, a quiet info line with a line icon: "Shift wajib dibuka sebelum transaksi." Near the bottom, a full-width 56px tall terracotta #C4471A button "Buka Shift" with white bold text, 16px radius, and a subtle muted caption under it "Satu shift aktif per kasir". Typography: Bricolage Grotesque ExtraBold headings, Plus Jakarta Sans body and numbers. Thin 2px line icons with rounded caps, generous spacing, clear hierarchy, nothing overlapping, no keyboard. Flat, clean product UI design, high detail, 8k. Aspect ratio 9:16 portrait.
```

### C2 — HP portrait: tutup shift dengan selisih kas (aspek 9:16)

```
Product UI mockup of a modern Android phone in portrait orientation, thin black bezel, front-on flat view, floating on a warm cream studio backdrop (#F7F2EA) with soft shadow, no hand, no person. The screen shows the "Tutup Shift" screen of an Indonesian F&B POS app called Racik, light theme, canvas #F7F2EA. Top bar: back arrow line icon and bold "Kopi Racik"; right a small green dot #1F7A5A and "Online". Title "Tutup Shift" in Bricolage Grotesque ExtraBold with muted subtitle "Sari · dibuka 08.00". First white card (#FFFFFF, 20px radius, 1px #E7DDD1 border) titled "Ringkasan penjualan" lists rows: "Tunai" Rp1.250.000, "QRIS" Rp450.000, "Transfer" Rp150.000, a hairline divider, then bold "Total penjualan" Rp1.850.000 and muted "41 transaksi". Second white card: "Modal awal" Rp200.000, bold "Tunai seharusnya" Rp1.450.000, then a highlighted field labeled "Uang fisik di laci" with large extra-bold "Rp1.430.000", then a soft red row (#FBE9E5) reading "Selisih" with "−Rp20.000" and small label "Kurang" in #C0392B. Bottom: full-width 56px tall terracotta #C4471A button "Tutup Shift" with white bold text, and beneath it a quiet text link with a printer line icon "Cetak ringkasan". Typography: Bricolage Grotesque ExtraBold headings, Plus Jakarta Sans body and tabular numerals. Thin 2px line icons, rounded corners, generous spacing, nothing overlapping, no keyboard. Flat, clean product UI design, high detail, 8k. Aspect ratio 9:16 portrait.
```

### D — Tablet 10" landscape: mode pemilik, detail menu "Kopi Susu" (aspek 16:10)

```
Product UI mockup of a 10-inch Android tablet in landscape orientation, front-on flat view, thin dark bezel, floating on a warm cream studio backdrop (#F7F2EA) with soft shadow, no hand, no person. The screen shows the owner "Kelola" mode of an Indonesian F&B POS app called Racik, light theme, canvas #F7F2EA, white cards #FFFFFF with 20px radius and 1px #E7DDD1 hairline. Top bar: back arrow line icon, breadcrumb "Kelola / Menu", right an outline pill "Mode Pemilik" and a small green dot "Online". Page header: title "Kopi Susu" in Bricolage Grotesque ExtraBold, muted "Kategori Kopi", small green badge "Aktif", outline button "Ubah". Two-column layout. Left card "Resep dasar" with muted caption "Hasil 1 porsi" and three ingredient rows, each with a tiny line icon, name and bold quantity right-aligned: "Espresso 18 g", "Susu 120 ml", "Gula 15 g". Right column top card "Harga & margin": rows "Harga jual" Rp18.000, "HPP" Rp7.500, and a mint highlight block (#E7F4EE) with label "Margin", big green #1F7A5A "58%" and a slim 58% filled progress bar in #1F7A5A. Right column bottom card "Varian": two rounded tabs "Panas" and "Dingin", each showing Rp18.000; below them a small "Modifier" list: "Extra Shot +18 g Espresso" and "Kurang Gula −7 g Gula", each with a small terracotta #C4471A icon. Typography: Bricolage Grotesque ExtraBold headings, Plus Jakarta Sans body and tabular numerals. Thin 2px line icons. Generous spacing, clear hierarchy, nothing overlapping, no keyboard. Flat, clean product UI design, high detail, 8k. Aspect ratio 16:10 landscape.
```

### E — Tablet 10" landscape: laporan laba kotor harian per menu (aspek 16:10)

```
Product UI mockup of a 10-inch Android tablet in landscape orientation, front-on flat view, thin dark bezel, floating on a warm cream studio backdrop (#F7F2EA) with soft shadow, no hand, no person. The screen shows the daily gross profit report in owner mode of an Indonesian F&B POS app called Racik, light theme, canvas #F7F2EA. Top bar: back arrow line icon, breadcrumb "Kelola / Laporan", right a small green dot #1F7A5A and "Online". Header: title "Laba Kotor Harian" in Bricolage Grotesque ExtraBold, muted date "Selasa, 22 Des 2026", pill selector "Hari ini" (active, #FBEAE2 fill, #C4471A text) and a small outline button "Pilih tanggal". Three summary cards in a row: "Pendapatan" Rp1.343.000, "HPP" Rp541.000, and an emphasis card with #E7F4EE background and deep green #1F7A5A text "Laba Kotor" Rp802.000. Below, a large white table card (20px radius, 1px #E7DDD1 border) with a muted uppercase header row "Menu | Terjual | Pendapatan | HPP | Laba Kotor" and five rows separated by hairlines, numbers right-aligned: "Kopi Susu" 28 porsi, Rp504.000, Rp210.000, Rp294.000; "Es Teh" 22 porsi, Rp176.000, Rp44.000, Rp132.000; "Ayam Geprek" 14 porsi, Rp308.000, Rp154.000, Rp154.000; "Nasi Goreng" 11 porsi, Rp220.000, Rp88.000, Rp132.000; "Pisang Goreng" 9 porsi, Rp135.000, Rp45.000, Rp90.000. Laba Kotor column is bold deep green #1F7A5A. Footer total row on #F7F2EA tint, bold: "Total" 84 porsi, Rp1.343.000, Rp541.000, Rp802.000. Typography: Bricolage Grotesque ExtraBold headings, Plus Jakarta Sans body and tabular numerals. Thin 2px line icons, generous spacing, nothing overlapping, no keyboard. Flat, clean product UI design, high detail, 8k. Aspect ratio 16:10 landscape.
```

---

## 3. Daftar "hindari" (negative prompt — tempel di kolom negative / "tanpa")

```
blurry, low resolution, pixelated, distorted text, misspelled text, gibberish text, lorem ipsum, placeholder text, boxes instead of text, English UI labels, dollar sign, euro sign, comma decimal, comic sans, decorative serif, heavy drop shadow, neon gradient, glassmorphism, 3D glossy buttons, skeuomorphism, cluttered layout, overlapping elements, truncated labels, hands, fingers, people, faces, keyboard, keypad, mouse, cables, desk clutter, phone in hand, app store badges, browser chrome, address bar, watermark, brand logos, stock photo, food photography, dark theme, multiple screens, extra devices, crooked perspective, tilted screen, perspective distortion, motion blur
```

---

## 4. Teks yang diharapkan per mockup (cek ejaan hasil)

| Mockup | Teks utama yang harus muncul |
|---|---|
| **A** | `Kopi Racik` · `Online` · `Menunggu sinkron · 2` · `Cari menu` · `Semua` `Kopi` `Non-Kopi` `Makanan` · `Kopi Susu` `Rp18.000` · `Es Teh` `Rp8.000` · `Ayam Geprek` `Rp22.000` · `Nasi Goreng` `Rp20.000` · `Pisang Goreng` `Rp15.000` · `2 item` · `Kopi Susu · Dingin ×1 Rp18.000` · `Ayam Geprek ×1 Rp22.000` · `Rp40.000` · `Bayar` |
| **B** | `Kopi Racik` · `Online` · `Pembayaran` · `2 item · Kopi Susu, Ayam Geprek` · `Rp40.000` · `Metode bayar` · `Tunai` `QRIS` `Transfer` · `Uang diterima` · `Uang Pas` `20rb` `50rb` `100rb` · `Tunai Rp50.000` · `Kembalian Rp10.000` · `Selesai` |
| **C1** | `Kopi Racik` · `Online` · `Buka Shift` · `Selasa, 22 Des 2026 · Kasir Sari` · `Modal awal tunai` · `Rp200.000` · `Isi 0 jika laci kas kosong` · `Shift wajib dibuka sebelum transaksi.` · `Buka Shift` · `Satu shift aktif per kasir` |
| **C2** | `Kopi Racik` · `Online` · `Tutup Shift` · `Sari · dibuka 08.00` · `Ringkasan penjualan` · `Tunai Rp1.250.000` · `QRIS Rp450.000` · `Transfer Rp150.000` · `Total penjualan Rp1.850.000` · `41 transaksi` · `Modal awal Rp200.000` · `Tunai seharusnya Rp1.450.000` · `Uang fisik di laci Rp1.430.000` · `Selisih −Rp20.000` · `Kurang` · `Tutup Shift` · `Cetak ringkasan` |
| **D** | `Kelola / Menu` · `Mode Pemilik` · `Online` · `Kopi Susu` · `Kategori Kopi` · `Aktif` · `Ubah` · `Resep dasar` · `Hasil 1 porsi` · `Espresso 18 g` · `Susu 120 ml` · `Gula 15 g` · `Harga & margin` · `Harga jual Rp18.000` · `HPP Rp7.500` · `Margin 58%` · `Varian` · `Panas` `Dingin` · `Modifier` · `Extra Shot +18 g Espresso` · `Kurang Gula −7 g Gula` |
| **E** | `Kelola / Laporan` · `Online` · `Laba Kotor Harian` · `Selasa, 22 Des 2026` · `Hari ini` · `Pilih tanggal` · `Pendapatan Rp1.343.000` · `HPP Rp541.000` · `Laba Kotor Rp802.000` · header `Menu` `Terjual` `Pendapatan` `HPP` `Laba Kotor` · baris `Kopi Susu 28 porsi Rp504.000 Rp210.000 Rp294.000` · `Es Teh 22 porsi Rp176.000 Rp44.000 Rp132.000` · `Ayam Geprek 14 porsi Rp308.000 Rp154.000 Rp154.000` · `Nasi Goreng 11 porsi Rp220.000 Rp88.000 Rp132.000` · `Pisang Goreng 9 porsi Rp135.000 Rp45.000 Rp90.000` · `Total 84 porsi Rp1.343.000 Rp541.000 Rp802.000` |

Cek aritmetika: A/B `18.000 + 22.000 = 40.000`, `50.000 − 40.000 = 10.000`; C2 `200.000 + 1.250.000 = 1.450.000`, `1.430.000 − 1.450.000 = −20.000`, `1.250.000 + 450.000 + 150.000 = 1.850.000`; D `(18.000 − 7.500) / 18.000 = 58,3% ≈ 58%`; E total pendapatan 1.343.000, HPP 541.000, laba 802.000.

---

## 5. Cara memakai

1. **Urutan**: jalankan **A dulu**. Kalau hasil A sudah cocok (warna, font, kerapian), jadikan gambar A sebagai **referensi gaya** (image-to-image / reference image / "use this as style reference") untuk B, C1, C2, D, E. Ini yang menjaga konsistensi palet, sudut kartu, dan ketebalan ikon. Jangan pakai B–E sebagai referensi untuk A.
2. **Aspek rasio**:
   - A, D, E → **16:10 landscape** (tablet 10"). Di Midjourney tambahkan `--ar 16:10 --style raw`; di DALL-E/GPT Image/Imagen pilih rasio landscape terdekat (16:10 atau 3:2) dan biarkan kalimat "Aspect ratio 16:10 landscape" di prompt sebagai penentu.
   - B, C1, C2 → **9:16 portrait** (HP; rasio asli ±9:19,5). Jika generator mendukung `9:19` atau `9:19.5`, pakai itu; kalau tidak, `9:16` cukup.
3. **Satu per satu**: satu prompt = satu gambar. Jangan gabung C1 dan C2. Simpan file dengan nama `mockup-A.png`, `mockup-B.png`, `mockup-C1.png`, `mockup-C2.png`, `mockup-D.png`, `mockup-E.png`.
4. **Kalau teks salah ketik** (paling sering di label kecil dan angka):
   - Ulangi generate 2–3 kali dengan seed sama; banyak model membaik saat diminta ulang.
   - Kecilkan jumlah teks: hapus kalimat daftar baris di prompt, minta "minimal text only: Bayar, Rp40.000" lalu tempel label lain di Figma/Canva.
   - Opsi aman: tambahkan `no text, icon-only layout, blank UI labels` (atau pakai negative `text`) untuk dapat komposisi bersih, lalu susun label Indonesia persis seperti tabel bagian 4 di atasnya. Untuk kebutuhan presentasi ke pemilik, cara ini lebih rapi daripada angka yang salah.
   - Jangan pernah menampilkan mockup dengan angka yang salah hitung ke pemilik — pakai hanya tabel bagian 4 sebagai sumber teks.
5. **Variasi yang berguna** (opsional, setelah set utama jadi):
   - A versi **offline**: ganti top bar `Online` → `Offline` (amber `#9A5B00`, dot amber) dan pill `Menunggu sinkron · 3`.
   - B versi **QRIS**: tab `QRIS` aktif, kotak QR besar, label "Dana diterima" dengan checkbox.
6. **Yang bukan tugas generator**: struktur komponen, kontras, dan ukuran hit target tetap mengacu ke token bagian 1 saat UI dibangun di Tailwind — mockup hanya untuk arah visual dan review pemilik.
