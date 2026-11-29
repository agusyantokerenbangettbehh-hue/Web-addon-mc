# Addon Hub

Katalog addon Minecraft Bedrock otomatis dari CurseForge API.

## Setup
1. Ambil API key gratis di https://console.curseforge.com
2. Upload folder ini ke GitHub, lalu import ke Vercel (vercel.com).
3. Di Vercel: Settings > Environment Variables, tambah `CF_API_KEY` = key lu. Redeploy.
4. ID game (78022) dan kategori Addons (4984) sudah jadi default di kode. Env var CF_GAME_ID dan CF_CLASS_ID hanya perlu kalau mau diganti.
   Setelah beres, hapus api/meta.js.

Key cuma ada di server (folder `api/`), gak pernah dikirim ke browser.
