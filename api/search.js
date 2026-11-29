const BASE = 'https://api.curseforge.com/v1';
const GAME = process.env.CF_GAME_ID || '78022';   // 78022 = Minecraft Bedrock di CurseForge
const CLASS = process.env.CF_CLASS_ID || '4984'; // 4984 = kategori Addons di Bedrock

module.exports = async (req, res) => {
  const key = process.env.CF_API_KEY;
  if (!key) return res.status(500).json({ error: 'CF_API_KEY belum diset' });
  const { q = '', sort = '2', index = '0' } = req.query;
  const p = new URLSearchParams({
    gameId: GAME, classId: CLASS, pageSize: '24',
    index: String(Math.max(0, parseInt(index) || 0)),
    sortField: String(parseInt(sort) || 2), sortOrder: 'desc'
  });
  if (q) p.set('searchFilter', String(q).slice(0, 80));
  try {
    const r = await fetch(`${BASE}/mods/search?${p}`, { headers: { 'x-api-key': key, Accept: 'application/json' } });
    if (!r.ok) return res.status(r.status).json({ error: 'CurseForge error ' + r.status });
    const j = await r.json();
    const items = (j.data || []).map(m => ({
      id: m.id, name: m.name, summary: m.summary,
      author: (m.authors && m.authors[0] && m.authors[0].name) || '',
      logo: m.logo && (m.logo.thumbnailUrl || m.logo.url),
      downloads: m.downloadCount, updated: m.dateModified,
      url: m.links && m.links.websiteUrl
    }));
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    res.json({ items, total: j.pagination ? j.pagination.totalCount : items.length });
  } catch (e) {
    res.status(502).json({ error: 'Gagal menghubungi CurseForge' });
  }
};
