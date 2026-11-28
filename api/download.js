const BASE = 'https://api.curseforge.com/v1';

module.exports = async (req, res) => {
  const key = process.env.CF_API_KEY;
  const id = parseInt(req.query.id);
  if (!key || !id) return res.status(400).send('Bad request');
  const h = { 'x-api-key': key, Accept: 'application/json' };
  try {
    const f = await fetch(`${BASE}/mods/${id}/files?pageSize=10`, { headers: h }).then(r => r.json());
    const file = (f.data || []).find(x => x.downloadUrl && x.downloadUrl.startsWith('https://'));
    if (file) return res.redirect(302, file.downloadUrl);
    // Author menonaktifkan download pihak ketiga -> arahkan ke halaman resmi
    const m = await fetch(`${BASE}/mods/${id}`, { headers: h }).then(r => r.json());
    const site = m.data && m.data.links && m.data.links.websiteUrl;
    if (site) return res.redirect(302, site + '/files');
    res.status(404).send('File tidak ditemukan');
  } catch (e) {
    res.status(502).send('Gagal menghubungi CurseForge');
  }
};
