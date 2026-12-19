const BASE = 'https://api.curseforge.com/v1';
const LOADER_IDS = { forge: '1', fabric: '4', quilt: '5', neoforge: '6' };

module.exports = async (req, res) => {
  const key = process.env.CF_API_KEY;
  const id = parseInt(req.query.id, 10);
  if (!key || !id) return res.status(400).send('Bad request');

  const h = { 'x-api-key': key, Accept: 'application/json' };
  const version = String(req.query.version || '').trim();
  const loader = String(req.query.loader || '').toLowerCase().trim();

  const q = new URLSearchParams({ pageSize: '10' });
  if (/^\d+\.\d+(\.\d+)?$/.test(version)) q.set('gameVersion', version);
  if (Object.prototype.hasOwnProperty.call(LOADER_IDS, loader)) q.set('modLoaderType', LOADER_IDS[loader]);

  try {
    let f = await fetch(`${BASE}/mods/${id}/files?${q}`, { headers: h }).then(r => r.json());
    let file = (f.data || []).find(x => x.downloadUrl && x.downloadUrl.startsWith('https://'));

    // Jika filter versi/loader tidak punya file cocok, fallback ke file terbaru
    if (!file && (q.has('gameVersion') || q.has('modLoaderType'))) {
      f = await fetch(`${BASE}/mods/${id}/files?pageSize=10`, { headers: h }).then(r => r.json());
      file = (f.data || []).find(x => x.downloadUrl && x.downloadUrl.startsWith('https://'));
    }

    if (file) return res.redirect(302, file.downloadUrl);

    const m = await fetch(`${BASE}/mods/${id}`, { headers: h }).then(r => r.json());
    const site = m.data && m.data.links && m.data.links.websiteUrl;
    if (site) return res.redirect(302, site + '/files');
    res.status(404).send('File tidak ditemukan');
  } catch (e) {
    res.status(502).send('Gagal menghubungi CurseForge');
  }
};
