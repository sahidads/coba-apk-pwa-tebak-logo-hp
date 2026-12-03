TEBAK LOGO PWA

Isi folder ini adalah aplikasi web statis tanpa framework dan tanpa dependensi eksternal.

CARA DEPLOY KE VERCEL
1. Ekstrak ZIP ini.
2. Upload folder tebak-logo-pwa ke repository GitHub (isi folder, bukan file ZIP-nya).
3. Di Vercel pilih Add New Project lalu import repository tersebut.
4. Framework Preset: Other.
5. Build Command: kosongkan.
6. Output Directory: ./ (root project).
7. Deploy. Pastikan domain menggunakan HTTPS.

CARA INSTALL DI ANDROID
1. Buka URL deployment menggunakan Google Chrome di Android.
2. Pilih Install App jika muncul, atau menu titik tiga > Install app / Add to Home screen.
3. Setelah terpasang, buka ikon Tebak Logo dari home screen.
4. Buka sekali saat online agar service worker menyimpan file aplikasi. Setelah itu game bisa dimainkan offline.

CATATAN
- PWA membutuhkan HTTPS (Vercel menyediakan HTTPS otomatis).
- Game ini berisi 10 logo dan pilihan jawaban; tidak menggunakan API, database, font eksternal, atau gambar dari internet.
- Jika mengubah file aplikasi di masa depan, ubah CACHE_NAME di sw.js (misalnya tebak-logo-v2) agar cache lama diganti.
