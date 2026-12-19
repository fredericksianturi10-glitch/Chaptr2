# chaptr pribadi — panduan singkat

Versi ini hanya untukmu: dikunci kata sandi, tanpa Firebase/Supabase. Buku dan catatan tersimpan di perangkat yang dipakai. Fitur AI memakai Claude API lewat Vercel (API key tidak pernah sampai ke browser).

## 1. Unggah ke GitHub
1. Ekstrak zip ini.
2. Buka repository GitHub kamu → **Add file → Upload files**.
3. Pilih **semua isi** folder `chaptr-pribadi` (bukan foldernya), seret ke GitHub → **Commit changes**.
   Di halaman utama repository harus terlihat `index.html` dan folder `api`.

## 2. Hubungkan ke Vercel
1. vercel.com → **Add New → Project**.
2. Jika repository tidak muncul / "tidak ada akses": tekan **Adjust GitHub App Permissions** → pilih repository-mu → **Save** → kembali dan muat ulang.
3. **Import** → Framework Preset: **Other**.
4. **Environment Variables**, isi:

| Nama | Isi |
|---|---|
| `APP_PASSWORD` | Kata sandi pilihanmu untuk membuka chaptr (buat yang panjang) |
| `ANTHROPIC_API_KEY` | Dari console.anthropic.com → API Keys |

5. **Deploy**. Catat alamatnya, misalnya `chaptr-xxxx.vercel.app`.

## 3. Pakai
1. Buka alamat itu di HP, masukkan kata sandi.
2. Pasang di layar utama: Android → tombol **Pasang**; iPhone (Safari) → Bagikan → **Tambah ke Layar Utama**.

## Catatan
- **Data ada di perangkat.** Buka menu **Progres → Cadangan data** untuk mengunduh cadangan secara berkala. File cadangan juga bisa dipulihkan di perangkat lain untuk memindahkan data.
- Menghapus data browser/situs akan menghapus buku di perangkat itu. Simpan cadangan.
- Mengganti `APP_PASSWORD` di Vercel (lalu Redeploy) membuat semua perangkat diminta kata sandi lagi.
- Biaya AI dihitung per pemakaian di akun Anthropic.
