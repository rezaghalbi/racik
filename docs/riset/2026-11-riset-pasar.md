# Riset pasar — November 2026

> Dokumen ini **input untuk `docs/01-discovery.md`**, bukan pengganti wawancara.
> Tujuannya mempersempit pertanyaan, bukan memutuskan produk.
>
> Konvensi: **[F]** = fakta dengan URL, **[A]** = asumsi/penilaian penulis dokumen.
> Harga adalah harga publik yang tertera di situs vendor, bukan hasil nego.

## 0. Metodologi dan batasannya

Tiga jalur riset dijalankan terpisah: (1) ulasan publik aplikasi POS, (2) keresahan pemilik
usaha F&B di komunitas daring, (3) sektor UMKM di luar F&B.

Batas yang harus diakui:

- `reddit.com/*.json` menolak akses (HTTP 403). Kutipan Reddit diambil dari halaman publik
  dan cuplikan indeks pencarian; konteks penuh sebagian tidak dibaca. **[F]**
- Google Play merender ulasan via JavaScript; hanya 3–5 ulasan per aplikasi yang terbaca utuh.
  Jumlah "±N ulasan" adalah perkiraan dari sampel + rasio bintang. **[A]**
- Pencarian "aplikasi kasir Indonesia" didominasi blog vendor (affiliate). Sumber semacam itu
  dibuang kecuali untuk data harga.
- **Tidak ada satu pun wawancara pelaku usaha.** Semua di bawah ini hipotesis yang harus
  dipatahkan atau dikonfirmasi di lapangan.

## 1. Lima temuan utama

1. **HPP otomatis sudah menjadi komoditas.** Tersedia di Rp36rb/bln (Bisakasir), Rp58rb/bln
   (Qasir), Rp55,5rb/bln sebagai plugin (Kasir Pintar). Premis "POS murah tidak bisa menghitung
   HPP" tidak lagi benar pada 2026. **[F]**
2. **Yang dibayar orang adalah kebocoran, bukan laporan.** Keluhan yang disertai angka rupiah
   hampir selalu soal uang hilang: kasbon karyawan, komisi platform, stok fiktif, piutang bon.
   Keluhan HPP hampir selalu tanpa angka. **[F]** untuk kutipannya, **[A]** untuk generalisasi.
3. **Keluhan #1 terhadap aplikasi POS adalah support, bukan fitur.** ±25 ulasan menyebut support
   lambat/tidak terjangkau; disusul fitur dasar yang dijual sebagai plugin (±20), lalu stok tidak
   berkurang dan data hilang saat update. **[A]** untuk hitungan, **[F]** untuk kutipan.
4. **Batch/expiry (FEFO) adalah satu-satunya celah fitur yang nyata di bawah Rp100rb/bln.**
   Di atas Rp100rb pun hanya Majoo Prime+ (Rp999rb) dan Olsera. **[F]**
5. **Kehadiran lokal adalah satu-satunya moat yang tidak bisa disalin vendor nasional.**
   Support saat jam sibuk adalah keluhan terbesar dan tidak bisa diselesaikan lewat chat bot. **[A]**

## 2. Peta kompetitor dan harga

| Produk | Harga publik | Resep/HPP | Batch/expiry | Catatan |
|---|---|---|---|---|
| Kasir Pintar | Pro Rp666rb/thn (≈55,5rb/bln); plugin Bahan Baku +55,5rb/bln; bundling Kuliner Rp1.499rb/thn | Ada, "HPP otomatis" | Tidak ada | Fitur dijual sebagai plugin terpisah |
| Qasir | Pro Rp699rb/12bln (≈58rb/bln); Pro Plus Rp1.199rb/12bln | Bahan Baku + Resep sejak Jul 2025 | Peringatan kedaluwarsa, bukan batch costing | Kompetitor harga paling berbahaya |
| Bisakasir | ≈Rp1.200/hari (≈36rb/bln) | Resep + HPP otomatis di paket Pro | — | Batas bawah harga pasar |
| Majoo | Starter 249rb, Advance 499rb, Prime 999rb, Prime+ quote — per outlet/bln, di luar PPN | Master Resep hanya Advance ke atas | Batch hanya Prime+ | Overkill untuk 30–300 trx/hari |
| Olsera | Rp1.288rb–2.688rb/thn (≈107–224rb/bln) | Bahan/Resep + Produksi Stok | Tidak ada | Paket bulanan dihapus |
| Moka | 299rb/499rb/799rb per outlet/bln | Resep hanya tier atas | Tidak ada | Backing GoTo |
| Pawoon | Free 7 trx/hari; Basic 149rb; Pro 299rb | Ada | — | — |

Sumber: halaman harga resmi masing-masing vendor (lihat §8).

**Implikasi harga [A]:** pembanding yang akan dipakai pembeli adalah Rp111rb/bln
(Kasir Pintar Pro + plugin Bahan Baku) dan Rp249–499rb/bln (Majoo). Bersaing di bawah Rp60rb
berarti bertarung dengan Bisakasir/Qasir di pasar volume dengan margin tipis dan tanpa
kemampuan mendukung. Angka harga final sengaja **belum dikunci**.

## 3. Keluhan pengguna aplikasi POS

### 3.1 Teknis

| Tema | Contoh kutipan (verbatim) | Sumber |
|---|---|---|
| Bug setelah update | *"Sangat kecewa setelah update malah eror, g bisa input kas keluar / kas masuk"* | Play Store Moka, 12 Sep 2026 |
| Perhitungan tidak konsisten | *"1 transaksi dengan nominal yg sama beda hasil keutungan nya kan kocak"* | App Store Kasir Pintar |
| Stok tidak berkurang | *"jual barang stok ga berkurang, di riwayat transaksi ada penjualan... mana item sudah di input 1300 item"* | Play Store Qasir, 26 Jul 2026 |
| Aplikasi berat | *"Aplikasi sangat lemot terasa sangat berat Padahal pakai ipad M3"* | App Store Kasir Pintar Dashboard |
| Data hilang saat update | *"pas update aplikasi versi terbaru malah data master saya pada hilang"* | App Store Majoo |
| Login gagal setelah bayar | *"Sudah berlangganan tetap ngga bisa login. 81 komplain ngga direspons"* | App Store Kasir Pintar Dashboard |

### 3.2 Model bisnis

| Tema | Contoh kutipan (verbatim) | Sumber |
|---|---|---|
| Fitur dasar dikunci / plugin berbayar | *"Every new feature which is basic in any other point of sale systems, now you want to charge for it extra money even if you have the pro version installed!"* | Play Store Kasir Pintar, 13 Des 2018 |
| Fitur tetap terbatas di tier premium | *"Meskipun pakai tipe Premium namun fiturnya tetap terbatas... invoice custom harus berbayar lagi"* | Play Store Olsera, 29 Jun 2026 |
| Support lambat | *"HOTLINENYA GAK BECUS... malah gak ada tindakan sama sekali"* | App Store Majoo |
| Pindah aplikasi | *"sukurlah akhir bulan ganti aplikasi, makin kesini makin ga beres"* | App Store Olsera |

### 3.3 Yang **tidak** ditemukan

- **Tidak ada ulasan publik yang mengeluh "saya butuh HPP dan tidak ada".** Yang ada justru
  permintaan menambahkan kolom persentase margin di samping HPP (Bisakasir, Agu 2026). **[F]**
  Artinya HPP sudah dianggap fitur standar, bukan alasan berpindah.
- **Tidak ditemukan keluhan eksplisit "karyawan tidak bisa pakai".** Proksi terdekat:
  *"aplikasinya bingung cara tambah stok produknya gimana"* (Olsera),
  *"it overwhelms most of the times"* (Majoo). Keluhan ini kemungkinan muncul di wawancara,
  bukan di ulasan publik. **[A]**

## 4. Keresahan pemilik usaha F&B

Diurutkan menurut intensitas temuan. Urutan ini **[A]**, bukan hitungan sistematis.

| # | Keresahan | Kutipan / angka | Sumber |
|---|---|---|---|
| 1 | Kasbon karyawan lalu kabur | *"Karyawan kasbon hampir 5 jt. Terus tiba" resign."* | Threads @mac.kitchen_ |
| 2 | Kecurangan staf pada stok | *"karyawan bisa bilang stok sisa 20 padahal mungkin cuma 10"* | r/finansial, 28 Feb 2025 |
| 3 | Tidak tahu untung bersih | *"Pengeluaran kadang tidak saya hitung detail. Jadi saya nggak tahu berapa untung bersih"* | DOI 10.61132/aspirasi.v3i5.2248 |
| 4 | Harga bahan naik, takut naikkan harga | *"Kalau mau dinaikkan, itu yang lain masih tetap harganya, jadi bingung"* | Kompas, 17 Apr 2022 |
| 5 | Omzet turun | *"Dulu pendapatan kotor bisa Rp2 juta lebih sampai Rp3 juta sehari"* → kini di bawah Rp500rb | Harian Kepri, 1 Des 2025 |
| 6 | Komisi platform | "Potongannya gede... tambah lagi Rp1.000 per transaksi"; ≈Rp6rb/menu | Kompas 19 Mar 2021; CNBC 29 Jun 2022 |
| 7 | Food waste | 6 warteg Bekasi: FLW 10,57% = Rp568.855 | DOI 10.29303/jaa.v7i2.187 |
| 8 | Pajak/perizinan | *"maksudnya otomatis PPh final 0,5% tanpa perlu daftar apa apa... gw makin bingung"* | r/indonesia, 2 Jan 2024 |
| 9 | Aplikasi POS terasa berat & mahal | *"Moka, Majoo, Pawoon... terasa terlalu 'berat'... biaya bulanannya lumayan buat bisnis mikro"* | r/kulineria, 18 Nov 2025 |

**Sudah diselesaikan aplikasi yang ada (menurut pemiliknya):** struk, rekap omzet harian, QRIS,
integrasi GoFood, stok otomatis — dikeluhkan hanya di detail (laporan tidak bisa lihat nama
customer, transfer stok error).

**Belum diselesaikan:** (a) HPP yang ikut berubah saat harga bahan naik; (b) waste/expiry dalam
rupiah; (c) kasbon dan kecurangan kasir; (d) laba bersih per channel setelah komisi.

## 5. Sektor di luar F&B

| Sektor | Masalah berulang | Celah | Sinyal mau bayar | Skala |
|---|---|---|---|---|
| Laundry kiloan | Cucian hilang/tertukar → sengketa, ganti rugi ½ harga, pelanggan churn | Bukti hitung per item + SLA antar-jemput, bukan kasir | Rp39–100rb/bln | ±30.000 usaha (klaim ASLI) |
| Bengkel motor | Pencatatan tidak terstruktur, stok part manual, tanpa database pelanggan | Katalog part per model motor + utang supplier | Ketoko Rp110rb/bln | >400.000, 95% UMKM |
| Toko bangunan | Piutang bon tak tertagih, pencatatan manual | Limit kredit per pelanggan, aging, surat jalan, konversi satuan | Bee dari Rp135rb/bln | Puluhan ribu **[A]** |
| Salon/barbershop | Jadwal bentrok, komisi capster, no-show | Sudah padat — sulit dibedakan | Kasera Rp99rb + Rp1.500/booking | ±101.000 **[A]** |
| Apotek | Stok/expired, FEFO, laporan manual | Sudah padat (Vmedis, GPOS, Medify) | Vmedis Mini Rp99rb/bln | 31.995 (Kemenkes 2024) |
| Peternakan broiler | Harga livebird di bawah HPP, DOC naik | Recording sudah komoditas; WTP software belum terbukti | Aplikasi gratis | 3,19 miliar ekor (bukan jumlah usaha) |
| Tembakau Temanggung | Modal Rp40jt → hasil Rp20jt, potongan 20%, ijon | Kosong di sisi petani, tapi petani bukan pembeli | Rendah | 13.391 ha (2026) |
| Jasa konstruksi kecil | Cost overrun material/upah/rework | Realisasi biaya harian & upah tukang | Belum terbukti | 98.418 BUJK, 86% kecil |

## 6. Penilaian kandidat

Skala 1–5, bobot sama. **Seluruh tabel ini [A]** — penilaian, bukan data.

| Kandidat | Nyeri berangka | Bisa dijangkau sendiri | WTP terbukti | Domain MVP kecil | Kompetisi longgar | Total |
|---|---|---|---|---|---|---|
| Laundry kiloan | 5 | 5 | 5 | 5 | 3 | **23** |
| Toko bangunan (piutang) | 5 | 3 | 4 | 3 | 4 | 19 |
| F&B versi kebocoran | 5 | 4 | 3 | 3 | 2 | 17 |
| Bengkel motor | 4 | 3 | 4 | 2 | 4 | 17 |
| Tembakau Temanggung | 5 | 2 | 1 | 2 | 5 | 15 |
| F&B versi HPP (scope sekarang) | 3 | 4 | 3 | 2 | 1 | 13 |
| Apotek | 4 | 2 | 4 | 2 | 1 | 13 |

Kriteria "bisa dijangkau sendiri" sengaja diberi bobot sama dengan "nyeri berangka", karena
temuan §3 menunjukkan produk ini menang atau kalah di **support**, bukan di fitur.

## 7. Implikasi terhadap premis Racik

| Premis lama (`docs/02-scope.md`) | Status setelah riset |
|---|---|
| "POS murah menghitung stok sebagai item, bukan bahan" | **Tidak lagi benar.** 5+ vendor punya resep/HPP. |
| "HPP adalah alasan orang membeli" | **Tidak terbukti.** HPP jarang disebut dengan angka; margin disebut. |
| "Batch/expiry adalah pelengkap" | **Terbalik.** Ini satu-satunya celah fitur yang tersisa di harga rendah. |
| "Segmen: kafe/warung 30–300 trx/hari" | **Belum diuji.** Plafon harga di segmen ini kemungkinan lebih tinggi dari asumsi (ada kafe membayar Majoo Rp249rb/bln untuk tier tanpa Master Resep). |

**Belum diputuskan, dan sengaja tidak diputuskan di dokumen ini:** sektor beachhead,
bentuk produk (POS penuh vs buku bukti), harga, multi-tenant, frontend, offline.

## 8. Aturan keputusan (ditulis sebelum wawancara, jangan diubah setelahnya)

> Lanjut ke sektor X hanya jika **≥3 dari 5** wawancara di sektor itu menyebut satu kebocoran
> **dengan angka rupiah**, dan **≥1** di antaranya bertanya "kapan bisa mulai".
> Jika tidak ada sektor yang lolos: belum ada bisnis, dan itu jawaban yang sah.

Status: **belum dijalankan.** Menunggu keputusan pemilik proyek.

## 9. Pertanyaan terbuka

- [ ] Apakah keluhan "kasbon/kecurangan staf" benar-benar terasa cukup sering untuk dibayar?
- [ ] Apakah pemilik laundry menganggap "bukti hitung" sebagai masalah, atau sudah menerima
      risiko hilang sebagai biaya operasional?
- [ ] Apakah support lokal benar-benar bisa dijual, atau hanya dianggap bonus?
- [ ] Berapa harga yang lolos tanpa perbandingan langsung dengan Bisakasir/Qasir?
- [ ] Kalau sektor di luar F&B dipilih, apakah repo ini dilanjutkan (stack tetap) atau diarsipkan?

## 10. Sumber

Harga: kasirpintar.co.id/harga · kasirpintar.co.id/kuliner · kasirpintar.co.id/bahan-baku ·
majoo.id/harga · majoo.id/informasi-update/fitur-master-resep · qasir.id/qasir-pro ·
olsera.com/id/pricing · mokapos.com/harga · pawoon.com/harga/ · bee.id/harga-beepos ·
billing.ketoko.co.id/paket · vmedis.com/apotek/vmedis-mini · laundryposapp.com/price ·
bilas.id/harga/paket-ideal · kasera.id

Keluhan: play.google.com (Moka, Kasir Pintar, Qasir, Olsera, Pawoon) ·
apps.apple.com/id (Kasir Pintar, Kasir Pintar Dashboard, Majoo, Olsera Office, Bisakasir) ·
mediakonsumen.com · threads.com/@mac.kitchen_ · threads.com/@bakso.balungan.bjn ·
reddit.com/r/finansial · r/indonesia · r/kulineria · kaskus.co.id · kompas.com ·
hariankepri.com · matamata.co · cnbcindonesia.com · katadata.co.id

Skala: bps.go.id (Statistik Penyediaan Makanan Minuman 2024: 5,28 juta usaha) ·
umkm.go.id (SIDT: 6.409.085 unit KBLI I) · asosiasilaundryindonesia.org ·
inews.id (bengkel) · techinasia.com (31.995 apotek) · binakonstruksi.pu.go.id (98.418 BUJK) ·
mediacenter.temanggungkab.go.id (13.391 ha tembakau)

Kutipan academic: doi.org/10.61132/aspirasi.v3i5.2248 · doi.org/10.29303/jaa.v7i2.187 ·
doi.org/10.1051/bioconf/202518604002
