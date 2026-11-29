# RASTA Cloud Render — panduan singkat

Paket ini menambahkan workflow GitHub Actions untuk menjalankan Remotion/Three.js/FFmpeg pada runner cloud GitHub. Ini bukan GPU cloud khusus: runner standar memakai CPU/software rendering (`GL=swangle`), sehingga render 3D dapat lambat dan durasi/kuota bergantung pada akun GitHub.

## Syarat proyek
- Proyek RobMotion harus berada di root repository GitHub (folder `.github`, `package.json`, `src/`, `scripts/`).
- File voiceover, jika dipakai, harus sudah ada di repository. Jangan memasukkan rahasia/API key ke repository.
- Komposisi harus sudah didaftarkan di `src/Root.tsx`.

## Menjalankan
1. Unggah seluruh isi proyek ke repository GitHub.
2. Buka tab **Actions** pada repository.
3. Pilih **RASTA Cloud Render** → **Run workflow**.
4. Isi Composition ID dan nama file MP4. Untuk VO, isi path file yang sudah ada di repo, misalnya `public/audio/vo.wav`.
5. Setelah workflow selesai, buka run tersebut dan unduh artifact `rasta-video-...`.

## Batasan penting
- GitHub Actions menjalankan render di cloud, tetapi tidak membuat adegan/film secara otomatis. Claude/Skill tetap harus membuat file film (sets, shots, captions, film.ts) terlebih dahulu.
- Runner standar tidak menyediakan GPU khusus. `GL=swangle` kompatibel untuk software rendering tetapi dapat sangat lambat untuk video panjang/1080x1920/60fps.
- Workflow ini belum mengunggah otomatis ke YouTube. Upload memerlukan YouTube API/OAuth dan persetujuan pengguna.
- Remotion memiliki ketentuan lisensi tersendiri. Periksa https://www.remotion.dev/license sebelum penggunaan komersial.
