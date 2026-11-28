# Addon Hub

Katalog addon Minecraft Bedrock otomatis dari CurseForge API.

## Setup
1. Ambil API key gratis di https://console.curseforge.com
2. Upload folder ini ke GitHub, lalu import ke Vercel (vercel.com).
3. Di Vercel: Settings > Environment Variables, tambah `CF_API_KEY` = key lu. Redeploy.
4. Buka `https://domainlu.vercel.app/api/meta` buat cek ID game & kategori.
   Kalau kategori Addons ternyata beda dari default, set `CF_GAME_ID` dan `CF_CLASS_ID`.
   Setelah beres, hapus `api/meta.js`.

Key cuma ada di server (folder `api/`), gak pernah dikirim ke browser.
