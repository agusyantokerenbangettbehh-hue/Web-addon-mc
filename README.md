# Addon Hub

Katalog addon Minecraft Bedrock otomatis dari CurseForge API.

## Setup
1. Ambil API key gratis di https://console.curseforge.com
2. Upload folder ini ke GitHub, lalu import ke Vercel (vercel.com).
3. Di Vercel: Settings > Environment Variables, tambah `CF_API_KEY` = key lu. Redeploy.
4. ID game (78022) dan kategori Addons (4984) sudah jadi default di kode. Env var CF_GAME_ID dan CF_CLASS_ID hanya perlu kalau mau diganti.
   Setelah beres, hapus api/meta.js.

Key cuma ada di server (folder `api/`), gak pernah dikirim ke browser.

## Fitur tambahan
- **Musik**: edit `music.js`. Tambah `sp: 'ID_ALBUM_SPOTIFY'` di album mana pun supaya tombol Putar muncul.
- **Notifikasi update**: addon yang di-download dipantau otomatis (disimpan di browser). Dicek saat web dibuka dan tiap 30 menit selama terbuka.
  Kalau web di-install ke layar utama (Chrome Android), browser juga bisa ngecek di latar belakang lewat `sw.js`.
- Notifikasi saat web benar-benar tertutup butuh server push (database + cron). Belum ada di versi ini.

## Sumber GitHub
- Katalog menggabungkan CurseForge dan repo GitHub berlabel topic Bedrock (`minecraft-bedrock-addon`, `mcaddon`, dll). Ubah daftar topic lewat env `GH_TOPICS` (pisahkan koma).
- Tambah env `GITHUB_TOKEN` (token GitHub gratis, tanpa izin khusus) biar kuota pencarian tidak cepat habis.
- Tombol Download GitHub mengambil file `.mcaddon`/`.mcpack` dari rilis terbaru. Kalau repo tidak punya, otomatis dibuka halaman rilisnya.
- Tes: buka `/api/github?q=` di browser, harus keluar daftar repo.

## Kategori
Chip kategori di bawah kolom cari: Addon, Texture Pack dan Shader, Map, Skin, Script, Semua. Sumber GitHub hanya aktif di Addon dan Semua.

## Daftar manual (addons.json)
Isi `addons.json` dengan addon pilihan sendiri. Tampil paling atas dengan label "Pilihan", ikut kena pencarian dan kategori.
Contoh isi:
```json
[
  {
    "name": "Offhand Torch",
    "summary": "Torch di offhand memancarkan cahaya.",
    "author": "namamu",
    "logo": "https://alamat-gambar.png",
    "download": "https://alamat-file.mcaddon",
    "url": "https://halaman-detail",
    "cat": "addons"
  }
]
```
`cat` boleh: addons, textures, maps, skins, scripts. Semua link harus diawali https://.

## Cari juga di
Tombol MCPEDL, Planet Minecraft, dan Modrinth di atas daftar membuka pencarian situs itu dengan kata yang sama.

## Alat (menu atas)
- **Skin dari gambar**: gambar jadi skin 64x64 (tampak depan), atau rapikan skin 64x32 lama jadi 64x64. Diproses di browser.
- **Seed**: simpan seed, buka Chunkbase/MCseedmap (seed otomatis disalin).
- **Koordinat Portal**: konversi Overworld dan Nether.

## Edisi Java
Tombol Bedrock/Java di baris kategori. Java memakai game CurseForge 432 (env `CF_JAVA_GAME_ID` kalau mau ganti) dengan kategori Mod, Modpack, Resource Pack, Shader, Data Pack, Map, Plugin. Sumber GitHub dan addons.json hanya untuk Bedrock (di addons.json boleh tambah `"ed": "java"` biar tampil di Java).
