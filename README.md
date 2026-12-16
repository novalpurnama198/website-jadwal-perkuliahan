[README.md](https://github.com/user-attachments/files/36412015/README.md)
# website-jadwal-perkuliahan# EduSchedule — Website Informasi Jadwal Perkuliahan

## Identitas Mahasiswa
- **Nama:** Noval Purnama
- **NIM:** 241091700210
- **Nomor absensi:** 19
- **Tema proyek:** Tema 19 — Website Informasi Jadwal Perkuliahan

## Deskripsi
EduSchedule adalah website informasi jadwal perkuliahan yang membantu mahasiswa melihat mata kuliah, dosen pengampu, ruang kelas, hari, dan jam perkuliahan. Website ini dibuat sebagai proyek UAS mata kuliah Pemrograman Web 1.

Data jadwal contoh di dalam proyek merupakan **data simulasi**, bukan jadwal resmi kampus. Silakan sesuaikan nama dosen, ruang, dan jadwal dengan data yang diberikan dosen.

## Tujuan
- Menyajikan jadwal perkuliahan dalam tampilan yang rapi.
- Memudahkan pencarian dan penyaringan jadwal.
- Menyediakan simulasi tambah, edit, dan hapus jadwal.
- Menerapkan HTML, CSS, JavaScript, DOM, event handling, jQuery, dan AJAX.

## Fitur
1. Dashboard ringkasan mata kuliah, jumlah jadwal, hari aktif, dan ruang.
2. Tabel jadwal perkuliahan.
3. Pencarian berdasarkan mata kuliah atau dosen.
4. Filter berdasarkan hari.
5. Form tambah dan edit jadwal.
6. Validasi input dan notifikasi.
7. Hapus jadwal dengan konfirmasi.
8. Penyimpanan data menggunakan `localStorage`.
9. AJAX jQuery untuk mengambil data dari `data/jadwal.json`.
10. Desain responsif untuk desktop dan smartphone.

## Teknologis
- HTML5 semantik
- CSS3 dan media query
- JavaScript (DOM, array, fungsi, perulangan, event handling)
- jQuery 3.7.1 melalui CDN
- AJAX `$.ajax()` dan file JSON
- localStorage

## Struktur Folder
```text
website_jadwal_perkuliahan/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── data/
│   └── jadwal.json
└── assets/
    └── screenshots/
```

## Penjelasan Implementasi Materi
- **HTML semantik:** menggunakan `header`, `nav`, `main`, `section`, `article`, dan `footer`.
- **CSS:** layout dashboard, tabel, formulir, dan media query responsif.
- **JavaScript dan DOM:** membaca input, memvalidasi formulir, memperbarui ringkasan, serta mengelola array jadwal.
- **Event handling:** `addEventListener()` untuk navigasi dan menu; event submit pada formulir.
- **jQuery:** selector ID/class, `.text()`, `.val()`, `.append()`, `.empty()`, `.on()`, `.remove()` melalui pengelolaan elemen, serta efek `.fadeIn()`, `.slideToggle()`, dan event mouse.
- **AJAX:** `$.ajax()` mengambil `data/jadwal.json` dan memperbarui tabel tanpa reload.
- **localStorage:** menyimpan perubahan data di browser.

## Dokumentasi Screenshot
![Tampilan utama](assets/screenshots/halaman-utama.png)
![Formulir jadwal](assets/screenshots/formulir-jadwal.png)
![Tampilan android](assets/screenshots/tampilan-android.png)
```

## Video Tutorial
- **Link video:** https://drive.google.com/file/d/1niuvHraCOIolwk1XyxmHvlv5JrToiQZX/view?usp=drive_link

Video tutorial menjelaskan identitas mahasiswa, tujuan website, navigasi, formulir dan validasi, tambah/edit/hapus jadwal, localStorage, struktur kode HTML/CSS/JavaScript, jQuery, AJAX, serta tampilan desktop dan smartphone.


