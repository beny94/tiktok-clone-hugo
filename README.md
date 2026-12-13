# ⚡ TikTok Clone Hugo Blog (petir.biz.id)

> Blog statis berbasis **Hugo** dengan tampilan dan pengalaman scrolling *Full-Screen Vertical Snap* persis seperti **TikTok (Mobile App & Desktop Web)**.

---

## 🌟 Fitur Utama

1. **Pengalaman TikTok Asli (Dual-Mode):**
   - **Mode Mobile:** Persis aplikasi TikTok! Ada tab atas (*Mengikuti* | *Untuk Anda*), bilah pencarian slide-down instan, action bar kanan (Like, Baca/Komentar, Simpan, Share), serta dock bawah (*Beranda, Temukan, +, Disimpan, Profil*).
   - **Mode Desktop Web:** Mirip TikTok versi browser dengan sidebar navigasi kiri, header pencarian rounded, kartu video vertikal presisi di tengah, dan navigasi keyboard (Panah Atas / Bawah atau tombol `j`/`k`).
2. **Media Dinamis (GIF & Efek Aerial):**
   - Mendukung format **GIF animasi** yang otomatis berputar di layar feed.
   - Mendukung **Efek Aerial (Ken Burns Zoom/Drift)** untuk gambar statis/arsitektur agar terasa bergerak halus seperti rekaman kamera sinematik.
3. **Penyimpanan Lokal (Offline Persistence):**
   - Tombol **Suka (❤️)** dan **Disimpan/Bookmark (🔖)** terhubung ke Browser `LocalStorage`. Status like dan bookmark tetap tersimpan saat halaman di-refresh.
   - Modal daftar artikel tersimpan yang bisa diakses kapan saja.
4. **Halaman Profil Kreator:**
   - Menampilkan profil lengkap, status follower, bio, dan seluruh postingan blog dalam format **Grid Video 3-Kolom** (tanpa pagination/next).
   - Mengetuk salah satu video di profil langsung melompat ke feed artikel tersebut.
5. **Mode Baca Penuh (Slide-Up Modal & Standalone Page):**
   - Pengunjung bisa membaca isi artikel lengkap via popup bottom sheet tanpa meninggalkan feed, atau membuka tautan mandiri `/posts/...`.

---

## 🚀 Panduan Menjalankan Secara Lokal

Pastikan Anda telah menginstal Hugo (disarankan versi extended):

```bash
# Jalankan development server
hugo server -D -p 1313
```

Buka browser Anda di `http://localhost:1313`.

---

## 📝 Panduan Blogging (Menulis Artikel Baru)

Untuk membuat artikel baru, buat file markdown di dalam folder `content/posts/nama-artikel.md`.

### Template Frontmatter Postingan:

```markdown
---
title: "Judul Postingan yang Menarik"
date: 2026-12-13T12:00:00+07:00
author: "@benyputrapetir"
tags: ["devops", "cloud", "kubernetes"]
likes: "1.2k"
comments: "84"
bookmarks: "310"
shares: "95"
bg_gradient: "linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)"

# PILIHAN MEDIA:
# 1. Jika ingin animasi GIF:
media_type: "gif"
media_url: "media/nama-animasi.gif"

# 2. Jika ingin gambar biasa dengan efek gerak drone/zoom (Aerial):
# media_type: "aerial"
# media_url: "media/foto-server.jpg"

audio_title: "petir.biz.id - Original Sound: DevOps Notes"
summary: "Ringkasan cepat 1-2 kalimat yang akan tampil sebagai caption di layar video TikTok."
---

Isi artikel lengkap ditulis di sini menggunakan format Markdown standar.
```

---

## 🎨 FAQ & Kustomisasi Penting

### 1. Kenapa harus ada `bg_gradient`?
Konfigurasi `bg_gradient: "linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)"` memiliki 3 fungsi penting:
- **Fallback Loading:** Memberikan warna latar belakang visual estetik yang langsung muncul sebelum file GIF/gambar besar selesai di-load oleh browser, sehingga tidak ada layar hitam kosong (*flash of empty content*).
- **Nuansa Samping Layar (Ambiance):** Di layar desktop, warna gradasi ini memancar lembut di area sekitar kartu postingan (menjadi latar belakang *glow atmosphere* yang unik per artikel).
- **Opsi Tanpa Media:** Jika suatu artikel tidak memiliki gambar (`media_url`), artikel tersebut tetap terlihat keren dengan kartu bergradasi warna neon/cyberpunk.

### 2. Bagaimana cara mengganti Logo & Branding?
Ada dua tempat logo yang bisa Anda sesuaikan di `layouts/index.html`:
- **Teks & Ikon Header Desktop:** Cari class `.tt-logo` di baris header atas:
  ```html
  <div class="tt-logo">
    <span class="logo-lightning">⚡</span> <!-- Ganti ikon atau ganti dengan tag <img src="..."> -->
    <span class="logo-text">petir<span class="logo-accent">.biz.id</span></span> <!-- Ganti teks brand Anda -->
  </div>
  ```
- **Avatar Profil (Lingkaran Petir ⚡):**
  - Pada class `.profile-avatar-top`, `.author-avatar`, dan `.profile-big-avatar`, Anda bisa mengganti karakter `⚡` dengan foto Anda sendiri:
  ```html
  <img src="/media/avatar-anda.png" alt="Avatar" class="avatar-img-custom" />
  ```
- **Favicon Browser:** Anda cukup meletakkan file favicon Anda di folder `static/favicon.ico`.

---

## ⚙️ File yang Perlu Disesuaikan

| File / Folder | Fungsi & Bagian yang Perlu Diubah |
| :--- | :--- |
| **`hugo.toml`** | Ubah `baseURL`, `title`, serta parameter `author` & `bio`. |
| **`content/posts/`** | Tempat menyimpan artikel markdown blog Anda. |
| **`static/media/`** | Tempat menyimpan aset gambar latar, avatar, atau file GIF postingan. |
| **`layouts/index.html`** | Template tampilan feed utama, sidebar desktop, dan profil mobile. |
| **`static/css/tiktok.css`** | Styling tampilan, warna aksen, ukuran kartu video, dan efek animasi. |
| **`static/js/tiktok.js`** | Logika interaksi (LocalStorage Like/Bookmark, navigasi keyboard, search). |

---

## 🌐 Deploy ke Production

Blog ini adalah static site Hugo murni tanpa dependensi backend. Anda bisa langsung deploy ke:
- **Cloudflare Pages:** Build command: `hugo --gc --minify`, Output directory: `public`
- **GitHub Pages:** Menggunakan GitHub Actions workflow bawaan Hugo
- **Vercel / Netlify:** Pilih preset `Hugo`.
