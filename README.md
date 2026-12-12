# Transition (alumni.scientaz.id)

Situs tiga bahasa (Indonesia, Inggris, Arab) untuk artikel penelitian "Dari Pondok ke Dunia Bebas" tentang transisi, negosiasi identitas, dan strategi adaptasi sosial alumni pesantren, KMI Pondok Modern Tazakka. Berisi Beranda, Artikel, Tim Peneliti, Institusi, Galeri, Kontak, Testimoni, dan Dashboard grafik.

Situs statis (HTML, CSS, JavaScript) tanpa proses build. Dipublikasikan dengan GitHub Pages (branch `main`, folder root) di domain `alumni.scientaz.id` (lihat `CNAME`).

Isi kontak (email, telepon, situs, media sosial, sejarah institusi) diisi di objek `CONFIG` di awal `app.js`; yang kosong tampil "Belum diisi".

## Backend (Supabase)

Proyek Supabase: **Website science** (`rxfmwgubbmwlyxeefbdk`). Skema ada di `supabase/alumni.sql`. Situs memanggil REST API Supabase langsung dari `backend.js` memakai kunci *publishable* (publik, aman di browser). Jangan pernah memasukkan service_role / secret key ke repo ini.

| Tabel | Isi | Aturan akses publik |
|---|---|---|
| `alumni_testimoni` | Testimoni pengunjung (teks) | Kirim: boleh (status otomatis `menunggu`). Baca: hanya yang `disetujui`. Ubah/hapus: tidak. |

Dibatasi maksimal 20 kiriman per 10 menit.

### Moderasi

Supabase -> Table Editor -> `alumni_testimoni` -> ubah kolom `status` dari `menunggu` ke `disetujui` (atau `ditolak`).

## Mencoba di komputer

Jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.
