# Addmod (Minecraft Bedrock & Java)

Katalog addon, mod, map, skin, texture pack, shader, dan data pack Minecraft Bedrock dan Java dari CurseForge API serta GitHub.

## Setup di Vercel
1. Ambil API key gratis di https://console.curseforge.com
2. Upload folder ini ke GitHub, lalu import ke Vercel (vercel.com).
3. Di Vercel: Settings > Environment Variables, tambah `CF_API_KEY` = API key kamu. Redeploy.
4. ID game default sudah terpasang di `api/search.js`:
   - Minecraft Bedrock: `CF_GAME_ID=78022` (default)
   - Minecraft Java: `CF_JAVA_GAME_ID=432` (default)
5. Opsional untuk kuota pencarian GitHub lebih besar, tambah env `GITHUB_TOKEN`.
   - Topic Bedrock default: `GH_TOPICS` (`minecraft-bedrock-addon,mcaddon,minecraft-addon,minecraft-bedrock`)
   - Topic Java default: `GH_JAVA_TOPICS` (`minecraft-mod,fabric-mod,forge-mod,neoforge,minecraft-java`)

API key hanya berada di server (folder `api/`), tidak pernah dikirim ke browser.

## Fitur Utama
- **Switcher Bedrock & Java**: Tombol di kanan atas hero untuk pindah antara edisi Minecraft Bedrock dan Minecraft Java. Pilihan disimpan otomatis di browser.
- **Filter Versi Minecraft**: Dropdown versi otomatis menyesuaikan edisi (`1.21` sampai `1.18` untuk Bedrock; `1.21.4` sampai `1.12.2` untuk Java) dan langsung dikirim ke API CurseForge (`gameVersion`), GitHub, serta tautan unduh.
- **Filter Mod Loader (Java)**: Saat edisi Java dipilih, tersedia dropdown loader `Fabric`, `Forge`, `NeoForge`, dan `Quilt` yang dipetakan ke enum resmi CurseForge (`modLoaderType`: `4`, `1`, `6`, `5`) dan topic GitHub.
- **Ikon piksel kustom di hero & hotbar**: Emblem piksel di samping judul hero serta ikon kategori pada hotbar berubah otomatis sesuai edisi dan kategori aktif.
- **Kategori & teks dinamis**: Judul, deskripsi, placeholder pencarian, label tombol unduh, jumlah item, dan cara pasang di footer otomatis menyesuaikan kombinasi edisi dan kategori:
  - Bedrock: Addon, Texture & Shader, Map, Skin, Script, Semua.
  - Java: Mod, Resource Pack, Shader, World, Modpack, Data Pack, Semua.
- **Animasi Langit Minecraft sesuai jam dunia**:
  - **Pagi** (`05:00 - 10:59`): Matahari terbit hangat, awan cerah, burung piksel, tema halaman terang.
  - **Siang** (`11:00 - 15:59`): Langit biru cerah, matahari tinggi, tema halaman terang.
  - **Sore** (`16:00 - 18:29`): Langit senja jingga-koral, obor dan jendela pondok mulai menyala.
  - **Malam** (`18:30 - 04:59`): Langit malam, bulan dan bintang berkedip, bintang jatuh, kunang-kunang, obor hangat, tema deepslate gelap.
  - Tersedia tombol pratinjau (`Otomatis`, `Pagi`, `Siang`, `Sore`, `Malam`) serta tombol `Jeda` / `Putar` animasi.
- **Musik & Notifikasi Update**: Tetap mendukung daftar album di `music.js` dan pemantauan pembaruan konten yang pernah diunduh lewat browser + `sw.js`.
