
# Dokumentasi Teknologi TaskLia

## 1. Git dan GitHub

Git adalah sistem version control yang digunakan untuk mencatat perubahan kode program. GitHub merupakan platform untuk menyimpan repository secara online dan bekerja sama dalam pengembangan aplikasi.

Beberapa perintah Git yang digunakan:
- `git init`: membuat repository Git.
- `git add`: menambahkan perubahan ke staging area.
- `git commit`: menyimpan riwayat perubahan.
- `git push`: mengirim perubahan ke GitHub.
- `git pull`: mengambil perubahan dari GitHub.
- `git branch`: mengelola branch.
- `git merge`: menggabungkan perubahan dari branch lain.

## 2. npm

npm (Node Package Manager) digunakan untuk mengelola package atau dependensi dalam proyek JavaScript dan TypeScript.

Perintah npm yang digunakan:
- `npm install`: memasang dependensi.
- `npm run dev`: menjalankan aplikasi dalam mode pengembangan.
- `npm run build`: membuat hasil build aplikasi.
- `npm run preview`: melihat hasil build secara lokal.

Dependencies adalah package yang dibutuhkan aplikasi saat berjalan, sedangkan devDependencies adalah package yang digunakan selama proses pengembangan.

## 3. TypeScript

TypeScript merupakan pengembangan dari JavaScript yang menyediakan sistem tipe data.

Contoh tipe data yang digunakan dalam TaskLia:
- `string`: untuk teks.
- `number`: untuk angka.
- `boolean`: untuk nilai benar atau salah.
- `array`: untuk menyimpan kumpulan data.
- `interface`: untuk menentukan struktur objek.
- `type`: untuk membuat tipe data khusus.
- `generic`: untuk membuat komponen atau tipe yang dapat menggunakan berbagai jenis data.

## 4. Vite

Vite merupakan build tool yang digunakan untuk menjalankan server pengembangan dan membuat versi produksi aplikasi.

Dalam TaskLia, Vite membantu proses pengembangan agar lebih praktis dan menyediakan proses build untuk publikasi aplikasi.

## 5. Environment Variables

Environment variables merupakan variabel konfigurasi yang disimpan di luar kode utama aplikasi.

TaskLia menggunakan file `.env` untuk menyimpan nama dan versi aplikasi.

File `.env.example` disediakan sebagai contoh konfigurasi. File `.env` dimasukkan ke `.gitignore` agar tidak ikut dikirim ke repository.

Catatan: Variabel dengan awalan `VITE_` dapat diakses oleh kode sisi browser, sehingga tidak boleh digunakan untuk menyimpan password atau informasi rahasia.

## 6. Compiler, Transpiler, dan Bundler

- Compiler adalah alat yang menerjemahkan atau memproses kode sumber ke bentuk lain serta dapat melakukan pemeriksaan tipe.
- Transpiler adalah alat yang mengubah kode dari satu bentuk atau versi bahasa pemrograman ke bentuk lain, misalnya TypeScript menjadi JavaScript.
- Bundler adalah alat yang menggabungkan berbagai file dan aset aplikasi agar siap digunakan dalam proses produksi.

Pada TaskLia, TypeScript digunakan untuk pemeriksaan tipe melalui perintah `tsc`, sedangkan Vite menangani proses build aplikasi.
