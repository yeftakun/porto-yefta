# Template Detail Proyek

Gunakan dokumen ini untuk menyiapkan konten case study proyek di portfolio. LLM yang mengerjakan riset sebaiknya memeriksa repository, dokumentasi, riwayat commit, screenshot, demo, dan sumber lain yang tersedia sebelum menulis.

## Panduan riset dan penulisan

- Bedakan fakta yang ditemukan dari dugaan. Jangan mengarang pengguna, metrik, fitur, kendala, teknologi, atau hasil.
- Sertakan catatan sumber atau lokasi bukti untuk setiap klaim penting. Jika informasinya tidak tersedia, tulis `Belum ditemukan` dan tanyakan kepada pemilik proyek.
- Prioritaskan detail yang membantu pembaca memahami tujuan proyek, cara kerjanya, keputusan teknis, dan kontribusi Yefta.
- Tulis ringkas dan konkret. Hindari kalimat promosi yang tidak didukung bukti.
- Jangan paksa semua proyek mengikuti urutan yang sama. Hapus bagian yang tidak relevan; dahulukan visual atau aspek proyek yang paling kuat.
- Jangan masukkan rahasia, kredensial, data pribadi, atau informasi internal yang tidak boleh dipublikasikan.

## Format konten yang dipakai website

Salin bagian ini untuk satu proyek. Teks dalam kurung siku adalah petunjuk yang harus diganti.

```js
{
  id: "[project-id]",
  title: "[Nama proyek]",
  subtitle: "[Satu kalimat yang menjelaskan proyek dan manfaat/fungsinya]",
  category: "[WEB PLATFORM / APPLICATION / DESKTOP SOFTWARE / kategori lain]",

  tags: [
    "[Jenis proyek]",
    "[Peran atau fokus]"
  ],

  overview: [
    "[Apa proyek ini, siapa yang menggunakannya, dan kebutuhan apa yang dilayani.]",
    "[Konteks tambahan yang penting, jika ada.]"
  ],

  problem: [
    "[Masalah atau kebutuhan sebelum proyek dibuat. Gunakan bukti yang ditemukan.]"
  ],

  solution: [
    "[Pendekatan yang dipilih dan cara solusi bekerja.]",
    "[Keputusan penting atau batasan yang memengaruhi implementasi.]"
  ],

  features: [
    {
      title: "[Nama fitur]",
      description: "[Perilaku fitur dan manfaatnya, secara spesifik.]"
    }
  ],

  contributions: [
    "[Bagian yang benar-benar dirancang atau dikerjakan Yefta.]",
    "[Tanggung jawab atau hasil kerja lain yang dapat diverifikasi.]"
  ],

  technologies: [
    { name: "[Teknologi]", icon: "[URL ikon yang sudah digunakan situs, atau kosongkan]" }
  ],

  gallery: [
    { src: "[path aset yang benar-benar tersedia]", caption: "[Apa yang ditampilkan]" }
  ],

  links: {
    github: "[URL repository atau string kosong]",
    demo: "[URL demo atau string kosong]"
  }
}
```

## Contoh pengisian: PrintOrder

Contoh berikut memakai informasi yang sudah tercantum di portfolio. Ini contoh bentuk dan tingkat detail, bukan hasil riset baru. Verifikasi lagi terhadap repository dan produk sebelum dipublikasikan.

```js
{
  id: "printorder",
  title: "PrintOrder",
  subtitle: "Platform pemesanan cetak mandiri melalui browser.",
  category: "WEB PLATFORM",

  tags: ["Web Application", "Full Stack"],

  overview: [
    "PrintOrder membantu pelanggan mengirim dokumen dan mengatur kebutuhan cetak melalui perangkat mereka sendiri.",
    "Alurnya menghubungkan antarmuka pelanggan dengan aplikasi Windows yang digunakan operator percetakan."
  ],

  problem: [
    "Pada alur konvensional, dokumen pelanggan dapat dikirim lewat aplikasi pesan lalu tersimpan di perangkat operator. Portfolio menyebut risiko salinan dokumen tertinggal, tetapi klaim dan ruang lingkupnya perlu dicocokkan dengan implementasi aktual."
  ],

  solution: [
    "Pelanggan dapat terhubung ke sesi toko, mengunggah dokumen, dan mengatur detail cetak melalui browser.",
    "Aplikasi Windows di sisi toko menerima dan mengelola pekerjaan cetak. Jelaskan mekanisme komunikasi dan masa penyimpanan hanya jika dapat dibuktikan dari kode atau dokumentasi."
  ],

  features: [
    {
      title: "Upload dan konfigurasi cetak",
      description: "Pelanggan mengirim dokumen dan menentukan opsi cetak yang didukung aplikasi. Riset opsi yang tersedia sebelum menyebut contoh spesifik."
    },
    {
      title: "Alur sisi toko",
      description: "Klien Windows menerima pekerjaan dari sistem dan mendukung proses operator percetakan."
    }
  ],

  contributions: [
    "Mengembangkan alur pelanggan dan fungsi sisi server.",
    "Mengembangkan klien Windows untuk alur kerja percetakan.",
    "Menangani komunikasi dan koordinasi pekerjaan cetak sesuai implementasi yang ditemukan."
  ],

  technologies: [
    { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
    { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
    { name: ".NET", icon: "https://cdn.simpleicons.org/dotnet/512BD4" },
    { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1" },
    { name: "WebSocket", icon: "https://cdn.simpleicons.org/socketdotio/010101" }
  ],

  gallery: [
    { src: "assets/images/projects/printorder/01-main-interface.jpg", caption: "Antarmuka utama" },
    { src: "assets/images/projects/printorder/02-customer-session.jpg", caption: "Sesi pelanggan" }
  ],

  links: {
    github: "https://github.com/yeftakun/PrintForm",
    demo: "https://printorder.web.id"
  }
}
```

## Catatan riset untuk LLM

Sebelum menyusun konten final, lampirkan ringkasan berikut agar klaim mudah diperiksa:

```text
Proyek:
Sumber yang diperiksa:
- [repository/file/dokumentasi/URL]

Fakta yang terverifikasi:
- [fakta] — bukti: [path, bagian, commit, atau URL]

Informasi yang belum diketahui atau perlu konfirmasi:
- [pertanyaan]

Konten final:
- [objek proyek dalam format di atas]
```

Pertahankan nama field agar mudah dipindahkan ke objek `PROJECTS` di `script.js`. Pastikan setiap path galeri memang ada di repository.
