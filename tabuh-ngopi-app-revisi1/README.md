# Tabuh Ngopi — Customer Ordering + Owner Dashboard

Frontend React + Vite untuk konsep Tabuh Ngopi. UI mengambil arah visual dari screenshot Figma yang disertakan dalam `Menu_Matcha.zip`: hero split hijau/peach, headline serif, minuman sebagai visual utama, menu card cokelat-hijau, serta warna brand. Screenshot hero referensi yang tersedia adalah `Screenshot_58.png`; desain tidak diganti menjadi template dashboard generik.

## Menjalankan

```bash
npm install
npm run dev
```

Buka URL yang ditampilkan Vite (biasanya http://localhost:5173). Untuk build produksi:

```bash
npm run build
npm run preview
```

## Bagian aplikasi

- **Customer website**: hero, menu dengan filter kategori, product cards, keranjang, checkout, about, contact.
- **Checkout**: semua pesanan website dikirim ke backend; jumlah item tidak mengalihkan checkout ke WhatsApp.
- **AI assistant**: `src/components/ChatAssistant.jsx` mengirim pesan ke backend aggregator, lalu backend meneruskannya ke AI Service.
- **Owner dashboard**: ringkasan, daftar pesanan aktif, filter channel, pencarian, detail pesanan, ubah status, dan riwayat.
- **Penyimpanan pesanan**: checkout memanggil `POST /api/orders`; backend menghitung ulang harga dan menyimpan pesanan agar dapat dilihat owner dari perangkat lain. Keranjang tetap disimpan di `localStorage`.

## Integrasi API

Frontend menggunakan `VITE_API_BASE_URL` sebagai alamat API (default `http://localhost:3000/api`). Jalankan backend aggregator dan atur `FRONTEND_ORIGIN` di backend ke origin Vite (default `http://localhost:5173`). Untuk chatbot, backend perlu dikonfigurasi dengan `AI_SERVICE_URL` dan AI Service harus menggunakan database PostgreSQL yang sama. Chatbot membuat sesi anonim dan menyimpan ID pengunjung/sesi di browser.

`src/services/orderService.js` menghubungkan dashboard ke endpoint backend untuk pesanan GrabFood dan Website. Checkout Website mengirim identitas pelanggan, ID menu, jumlah, dan catatan ke endpoint publik `POST /api/orders`; harga dan total dihitung backend berdasarkan katalog Website, bukan nilai dari browser. Backend menyimpan status pembayaran sebagai `pending`. Untuk pembayaran tunai/transfer manual, owner mengonfirmasi pembayaran yang sudah diterima dari detail pesanan di dashboard; pesanan lalu menjadi `Baru` dan status operasional dapat diperbarui. Konfirmasi manual ini memerlukan implementasi endpoint `PATCH /api/orders/:id/payment` di backend.

Jika backend memakai PostgreSQL, jalankan `npm run db:migrate` pada repository backend sebelum checkout. Tanpa `DATABASE_URL`, backend menggunakan memori lokal sehingga pesanan hilang saat backend restart.

`src/services/channelAdapters.js` adalah titik sambung channel marketplace. Untuk alur live yang aman, gunakan:

1. GrabFood/ShopeeFood mengirim order melalui mekanisme integrasi resmi/partner ke backend.
2. Backend memverifikasi webhook, menyimpan order, dan menormalisasi data ke format aplikasi.
3. Frontend owner mengambil data dari backend (misalnya `GET /orders`) dan melakukan aksi status melalui endpoint backend.

**Catatan penting:** frontend ini belum mengklaim sudah terhubung ke API GrabFood atau ShopeeFood. Akses marketplace memerlukan akses integrasi/partner yang sesuai dan kredensial di backend; jangan menaruh secret key di React/browser. Setelah API dan database milikmu dikirim, endpoint serta pemetaan field dapat disesuaikan.

## Struktur folder

```text
src/
  components/       # CartDrawer, ChatAssistant, ProductCard
  data/             # data menu + formatter harga
  pages/            # CustomerSite, OwnerDashboard
  services/         # orderService, channelAdapters
  main.jsx
  styles.css
public/assets/      # aset gambar yang kamu kirim dari Figma/export
```

Setiap fitur dibuat terpisah agar ChatAssistant, CartDrawer, atau bagian lain bisa dilepas tanpa membongkar keseluruhan aplikasi.

## Catatan kesesuaian Figma

Link Figma tidak dapat dibaca langsung dari sesi ini, jadi implementasi visual didasarkan pada screenshot referensi yang ada di ZIP. Untuk pencocokan pixel-perfect seluruh frame, kirim export PNG tiap frame pada ukuran 1x/2x atau aktifkan akses view yang bisa dibuka. Screenshot hero yang ada sudah dipakai sebagai acuan konsep; detail yang belum tampak di screenshot tidak ditebak sebagai spesifikasi Figma.
