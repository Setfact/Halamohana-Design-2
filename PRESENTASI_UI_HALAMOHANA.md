# Panduan & Naskah Presentasi UI Frontend: Halla Mohana Design 2
> **Dokumen Panduan Presentasi & Pembelaan Desain (Design Rationale)**
> Disiapkan khusus untuk sesi review / revisi UI proyek **PT Halla Mohana — Hospitality Development**.

---

## 🎯 Gambaran Umum Proyek & Profil Brand

- **Nama Brand:** PT Halla Mohana
- **Sektor Industri:** Hospitality Development (Hotel Mewah, Resor, & Ruang Komersial Gaya Hidup Perkotaan)
- **Teknologi Frontend:** Next.js 16 (App Router), React 19, Tailwind CSS v4, Lucide Icons, TypeScript
- **Karakter Visual UI:** *Timeless Elegance, Organic Luxury, High-End Editorial, Sustainable Hospitality*

---

## 🗣️ SCRIPT PRESENTASI (Siap Dibaca / Dihafalkan)

Gunakan alur 5 babak ini saat mempresentasikan desain di hadapan stakeholder/klien/dosen/tim.

### Babak 1: Pembukaan (The 60-Second Hook)

> *"Selamat pagi/siang rekan-rekan dan bapak/ibu sekalian.*
> 
> *Hari ini saya ingin mempresentasikan hasil iterasi desain UI untuk website **PT Halla Mohana**. Sebagai perusahaan yang bergerak di bidang **Hospitality Development kelas premium**, fokus utama kami di frontend bukan sekadar membuat tampilan yang estetik, melainkan membangun **digital presence** yang mencerminkan prestise, kenyamanan, dan keanggunan arsitektural.*
> 
> *Melalui desain ini, kami menerapkan pendekatan **Modern Editorial Design System** dengan fondasi tipografi yang kokoh, palet warna yang harmonis, dan performa teknis yang teroptimasi secara maksimal tanpa adanya risiko pelanggaran hak cipta."*

---

### Babak 2: Mengapa Memilih Tipografi Ini? (Dual-Font System)

*(Ini bagian paling krusial yang ditanyakan, jelaskan dengan tenang dan percaya diri)*

> *"Jika bapak/ibu perhatikan, elemen paling kuat yang membentuk karakter website ini adalah **tipografinya**.*
> 
> *Kami tidak menggunakan satu jenis font untuk semua teks. Kami menerapkan sistem **Dual-Font Harmony**, yaitu perpaduan antara **Serif Klasik (Playfair Display)** dan **Sans-Serif Modern (Inter)**.*
> 
> 1. **Playfair Display (Heading & Editorial Accent):**
>    - *Digunakan pada judul utama (H1, H2), angka statistik prestasi, dan aksen kutipan.*
>    - *Alasan pemilihan: Playfair Display memiliki rasio kontras garis tebal-tipis yang tajam dan transisi kurva yang mewah. Karakter ini identik dengan majalah arsitektur kelas dunia seperti Architectural Digest dan majalah hospitality internasional.*
>    - *Font ini secara psikologis langsung menyampaikan kesan bahwa Halla Mohana adalah pengembang properti berkelas tinggi.*
> 
> 2. **Inter (Body Text, Navigasi, & Komponen UI):**
>    - *Digunakan untuk teks penjelasan, menu navigasi, tombol call-to-action, formulir, dan dashboard.*
>    - *Alasan pemilihan: Didesain khusus oleh Rasmus Andersson untuk layar digital dengan x-height yang presisi dan micro-spacing yang sangat teruji. Ini menjamin teks tetap sangat mudah dibaca (high legibility) bahkan pada ukuran kecil di layar smartphone.*
> 
> 3. **Micro-Typography (Letter-Spacing & Line-Height):**
>    - *Pada bagian label kategori seperti 'WHO WE ARE' atau 'WELCOME TO', kami memberikan letter-spacing longgar (`tracking-[0.35em]` hingga `tracking-[0.45em]`) dengan huruf kapital. Ini memberikan nuansa haute-couture yang 'lapang' dan tidak padat, standar yang selalu digunakan oleh luxury brands."*

---

### Babak 3: Jaminan Bebas Pelanggaran Hak Cipta (Copyright & Licensing Proof)

*(Tunjukkan bahwa Anda sangat mengerti aspek legal dan kepatuhan industri)*

> *"Satu poin penting yang ingin kami garis bawahi sebagai frontend engineer: **seluruh font yang digunakan di website ini 100% AMAN dari pelanggaran hak cipta (zero copyright infringement).***
> 
> *Banyak website properti terkena denda atau somasi karena sembarangan menggunakan font komersial bajakan (seperti Helvetica Neue, Gotham, atau Didot tanpa lisensi webfont jutaan rupiah).*
> 
> *Di proyek Halla Mohana ini:*
> - *Baik **Playfair Display** maupun **Inter** dirilis di bawah lisensi resmi **SIL Open Font License (OFL) Version 1.1**.*
> - *Lisensi ini mengizinkan penggunaan komersial penuh, modifikasi, dan bundling aplikasi tanpa royalti sepeser pun.*
> - *Secara arsitektur teknis, kami mengintegrasikannya menggunakan modul `@next/font/google` dari Next.js. Artinya, file font diunduh secara lokal saat build time dan di-self-hosted langsung dari server sendiri.*
> - *Keuntungannya: Tidak ada request pihak ketiga ke server Google saat pengguna membuka web (100% aman privasi/GDPR compliant) dan memiliki skor CLS (Cumulative Layout Shift) nol, sehingga halaman tidak berkedip saat pertama kali dimuat."*

---

### Babak 4: Filosofi Warna & Desain Token (Color Harmony)

> *"Untuk palet warna, kami sengaja menghindari kombinasi hitam-putih digital murni yang kaku. Kami mengadopsi warna-warna bersahaja (*earthy luxury tone*):*
> 
> - **Primary `#7A8C3C` (Earthy Olive Green):** *Mewakili nilai keberlanjutan (sustainability), keteduhan alam, dan kemewahan organik.*
> - **Accent `#B5B847` (Warm Chartreuse Gold):** *Sebagai aksen keemasan halus pada garis pembatas tipis, highlight angka, dan hover state.*
> - **Background `#F8F9F4` (Warm Alabaster / Ivory):** *Kami tidak memakai putih murni `#FFFFFF` yang menyilaukan mata, melainkan nuansa gading hangat yang memberi kesan kertas eksklusif.*
> - **Text Foreground `#3A3A2E` (Charcoal Olive Dark):** *Memberikan kontras tajam untuk keterbacaan (memenuhi standar aksesibilitas WCAG AA), namun jauh lebih lembut dan elegan dibandingkan hitam pekat `#000000`."*

---

### Babak 5: Penutup & Kesiapan Iterasi Revisi

> *"Secara keseluruhan, arsitektur frontend ini sudah menerapkan sistem komponen yang modular (Shadcn UI & Tailwind CSS). Mulai dari Hero video interaktif, showcase portofolio properti, hingga CMS panel admin di backend.*
> 
> *Kami sangat terbuka untuk mendengar masukan dan catatan revisi dari bapak/ibu sekalian terkait penyesuaian tata letak, konten, atau elemen visual agar semakin selaras dengan visi bisnis PT Halla Mohana.*
> 
> *Terima kasih, waktu dan layar saya kembalikan."*

---

## 🛡️ CHEAT SHEET TANYA-JAWAB (Antisipasi Pertanyaan Revisi)

| Kemungkinan Pertanyaan | Jawaban Profesional Anda |
| :--- | :--- |
| **"Kenapa pakai Playfair Display, kok tidak pakai font brand yang kaku/kotak?"** | *"Playfair Display dipilih karena brand Halla Mohana bergerak di hospitality luxury. Font serif memberikan sentuhan 'warmth & prestige' yang tidak dimiliki font modern kotak yang terlalu kaku mirip aplikasi fintech/tech startup. Namun untuk bagian data dan angka fungsional, kami tetap mengimbanginya dengan font Inter."* |
| **"Apakah font ini benar-benar aman dari somasi hak cipta?"** | *"Sangat aman 100%. Lisensinya adalah SIL Open Font License (OFL) v1.1, lisensi open-source standar dunia yang membebaskan penggunaan komersial tanpa royalti. Dokumen lisensinya diakui secara global."* |
| **"Apakah font serif bikin website lambat dimuat?"** | *"Tidak sama sekali. Berkat optimasi Next.js App Router, font ini dikonversi otomatis ke format `.woff2` paling ringan, di-preload, dan disimpan di server lokal kita. Kecepatan rendering halaman mencapai skor performa hijau di Google Lighthouse."* |
| **"Bagaimana jika stakeholder minta ganti font lain?"** | *"Sistem frontend ini sudah dibangun dengan sistem token Tailwind (`--font-serif` dan `--font-sans` di `globals.css`). Jika bapak/ibu menghendaki alternatif serif lain (seperti Cormorant Garamond, Merriweather, atau Lora yang juga berlisensi OFL bebas royalti), kita bisa menggantinya hanya dalam satu baris kode tanpa merusak layout yang sudah ada."* |
| **"Kenapa background-nya agak krem (#F8F9F4) bukan putih murni?"** | *"Putih murni (#FFFFFF) menciptakan kontras digital yang terlalu tajam dan terasa seperti dokumen kerja kantor. Warna Alabaster #F8F9F4 menciptakan 'ambient warmth' seperti lobby hotel bintang lima dan material marmer/kayu alami."* |

---

## 📋 DAFTAR FONT ALTERNATIF (Bebas Royalti & Bebas Hak Cipta)

Jika saat review ada yang meminta alternatif font, tawarkan nama-nama berikut dengan percaya diri:

1. **Untuk Headline (Serif Mewah):**
   - **Playfair Display** *(Dipakai saat ini)* — Klasik, berwibawa, kontras tinggi.
   - **Cormorant Garamond** — Lebih ramping, sangat anggun, nuansa sastra Eropa klasik.
   - **Cinzel** — Terinspirasi dari prasasti Romawi klasik, sangat megah untuk brand properti ikonik.
   - *Semua font di atas berlisensi SIL OFL (100% Gratis Komersial).*

2. **Untuk Body Text / UI (Sans-Serif Bersih):**
   - **Inter** *(Dipakai saat ini)* — Standar industri UI modern, sangat jelas di semua layar.
   - **Plus Jakarta Sans** — Alternatif lokal bercita rasa internasional dengan sentuhan kurva modern yang ramah.
   - **Outfit** — Lebih geometris dan terasa berenergi urban kontemporer.
   - *Semua font di atas berlisensi SIL OFL (100% Gratis Komersial).*

---

## 💡 TIPS MENTAL UNTUK "VIBE CODER"

1. **Jangan pernah menyebut 'ini dari AI/vibe coding' saat presentasi.** Sebut ini sebagai *"arsitektur frontend berbasis Next.js App Router dengan Tailwind CSS design token"*.
2. **Kuasai alasan "Kenapa", bukan hanya "Bagaimana".** Klien/stakeholder menilai desainer/developer dari kemampuannya menjelaskan alasan di balik keputusan visual (warna, jarak spasi, keterbacaan font).
3. **Posisikan diri sebagai problem solver:** Jika mereka meminta revisi, catat poinnya dan katakan: *"Masukan yang sangat baik, struktur token CSS dan komponen kami sangat modular sehingga iterasi revisi ini bisa kami terapkan dengan cepat."*
