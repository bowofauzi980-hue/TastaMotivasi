# RASTA RobMotion Cloud

Adaptasi cloud untuk mesin RobMotion asli (Remotion + React Three Fiber).

## Status dan batasan
- Source engine dan contoh film RobMotion disertakan di folder `template/`.
- GitHub Actions disiapkan untuk render di runner CPU standar, bukan GPU. Render 3D dapat lambat.
- Claude/Skill tetap membuat adegan film dan file proyek; workflow hanya merender source yang sudah ada.
- Upload YouTube belum otomatis; perlu integrasi OAuth/API dan persetujuan.

## Struktur
- `SKILL.md`: instruksi Claude RobMotion.
- `template/`: engine dan proyek Remotion.
- `.github/workflows/rasta-render.yml`: workflow render manual.
- `CLOUD-SETUP-ID.md`: panduan singkat.

## Penting
Sebelum render, source film dan VO harus sudah tersedia di repository. Periksa lisensi RobMotion dan Remotion sebelum penggunaan komersial.
