const BASE = 'https://api.curseforge.com/v1';

// GET /api/updates?ids=1,2,3 -> file terbaru tiap addon
module.exports = async (req, res) => {
  const key = process.env.CF_API_KEY;
  if (!key) return res.status(500).json({ error: 'CF_API_KEY belum diset' });
  const ids = String(req.query.ids || '').split(',').map(Number).filter(n => n > 0).slice(0, 50);
  if (!ids.length) return res.json({ items: [] });
  try {
    const r = await fetch(BASE + '/mods', {
      method: 'POST',
      headers: { 'x-api-key': key, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ modIds: ids })
    });
    if (!r.ok) return res.status(r.status).json({ error: 'CurseForge error ' + r.status });
    const j = await r.json();
    const items = (j.data || []).map(m => {
      const f = (m.latestFiles || []).slice().sort((a, b) => new Date(b.fileDate) - new Date(a.fileDate))[0];
      return f ? { id: m.id, fileId: f.id, fileName: f.displayName || f.fileName, fileDate: f.fileDate } : null;
    }).filter(Boolean);
    res.setHeader('Cache-Control', 's-maxage=300');
    res.json({ items });
  } catch (e) {
    res.status(502).json({ error: 'Gagal menghubungi CurseForge' });
  }
};
