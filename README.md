# Tugas 11 - Front End Dasar (Vue)

## Identitas
- Nama : Mustafida
- NIM  : F1D02410126
- Tema data : Buku

## Cara Menjalankan
1. Pasang seluruh dependensi proyek:
   ```bash
   npm install
   ```
2. Jalankan server pengembangan lokal:
   ```bash
   npm run dev
   ```
3. Buka alamat lokal yang ditampilkan di terminal (umumnya `http://localhost:5173/`).
4. Bangun proyek untuk kebutuhan produksi:
   ```bash
   npm run build
   ```

## Halaman dan Rute
| Rute | Halaman | Isi |
| :--- | :--- | :--- |
| `/` | Beranda (`HomeView.vue`) | Sambutan singkat aplikasi katalog buku dan tautan menuju halaman daftar buku. |
| `/buku` | Daftar (`BukuListView.vue`) | Menampilkan seluruh data buku menggunakan `v-for` dan `:key`, masing-masing dilengkapi tautan ke halaman detail. |
| `/buku/:id` | Detail (`BukuDetailView.vue`) | Menampilkan seluruh field satu buku berdasarkan `id`; jika `id` tidak ditemukan, menampilkan pesan tidak ditemukan dan tautan kembali ke daftar. |
| `/tentang` | Tentang (`TentangView.vue`) | Menampilkan identitas pembuat (Nama dan NIM) serta jumlah data buku yang dihitung secara dinamis dari panjang array (`bukuAwal.length`). |
| `/:pathMatch(.*)*` | 404 (`NotFoundView.vue`) | Halaman fallback ketika rute yang diakses tidak terdaftar. |

## Pengujian
![Halaman Beranda](screenshots/01-beranda.png)
Halaman beranda tampil dengan menu navigasi utama dan tautan menuju daftar buku.

![Halaman Daftar Buku](screenshots/02-daftar-buku.png)
Seluruh data buku tampil menggunakan `v-for` dan `:key` dengan tautan detail pada tiap kartu.

![Halaman Detail Buku](screenshots/03-detail-buku.png)
Halaman detail menampilkan informasi lengkap buku sesuai `id` yang dipilih dari daftar.

![Halaman Detail ID Tidak Ditemukan](screenshots/04-detail-tidak-ditemukan.png)
Akses ke `/buku/10` menampilkan pesan bahwa buku tidak ditemukan karna jumlah buku hanya ada 9 saja beserta tautan kembali ke daftar buku.

![Halaman Tentang](screenshots/05-tentang.png)
Halaman tentang memperlihatkan nama, NIM, dan jumlah data buku yang dihitung otomatis dari array.

![Halaman 404](screenshots/06-404.png)
Akses ke rute yang tidak terdaftar seperti `/asal-asalann` menampilkan halaman 404.

![Hasil Build Berhasil](screenshots/07-build-berhasil.png)
Perintah `npm run build` berjalan sukses tanpa error dan menghasilkan berkas produksi.

## Deklarasi Penggunaan AI
| Bagian | Alat AI | Dipakai untuk apa | Cara saya memeriksa hasilnya |
| :--- | :--- | :--- | :--- |
| `code` | Gemini | Membantu dalam melihat debugging | Melihat kembali kesesuaian code yang di berikan |
| `README.md` | Gemini | Membantu menyusun kerangka dokumentasi dan penjelasan teknis | Membaca ulang setiap bagian agar sesuai dengan implementasi kode dan syarat tugas |

Contoh prompt yang digunakan:
- *"Dari code ini, bagian mana yang error?"*

## Kesimpulan & Kendala

### Jawaban Pertanyaan
1. **Apa bedanya `RouterLink` dengan `<a href>` biasa?**
   `RouterLink` melakukan navigasi sisi klien (*client-side routing*) lewat Vue Router sehingga perpindahan antarhalaman mengganti komponen tanpa memuat ulang (*reload*) seluruh halaman browser, serta otomatis memberikan kelas tautan aktif (`router-link-active`) pada rute yang sedang dibuka. Sebaliknya, `<a href>` biasa memicu permintaan navigasi penuh ke server/browser yang memuat ulang halaman sehingga state aplikasi di memori bisa tereset.

2. **Mengapa `route.params.id` perlu diubah menjadi angka sebelum dibandingkan dengan `id` di data?**
   Nilai parameter pada URL (`route.params.id`) bertipe `string` (teks), sedangkan `id` pada objek data di `buku.js` bertipe `number` (angka). Jika dibandingkan langsung dengan operator kesetaraan ketat (`===`), `'1' === 1` akan bernilai `false` karena tipenya berbeda. Mengonversinya dengan `Number(route.params.id)` menyamakan tipe data sehingga pencocokan `id` dapat berjalan akurat.

### Kendala dan Solusinya
- **Kendala:** Saat menguji rute detail dengan ID yang tidak ada (seperti `/buku/10`), komponen perlu tetap ter-render agar pesan ramah pengguna dapat muncul alih-alih halaman kosong atau error.
  **Solusi:** Menggunakan `computed()` dengan `.find()` pada array `bukuAwal` dan menampilkan blok kondisional `v-if="buku"` serta `v-else` lengkap dengan `RouterLink` kembali ke `/buku`.
- **Kendala:** Memastikan `node_modules` dan `dist` tidak ikut terunggah ke repository GitHub.
  **Solusi:** Memeriksa isi `.gitignore` sebelum melakukan `git add` dan `git commit`, lalu memverifikasi repository `T11-VUE-ROUTER` agar bersih sesuai ketentuan.