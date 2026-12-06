const BASE = 'https://api.curseforge.com/v1';
const GAME = process.env.CF_GAME_ID || '78022';      // Minecraft Bedrock
const JAVA = process.env.CF_JAVA_GAME_ID || '432';   // Minecraft Java
const CLASS = process.env.CF_CLASS_ID || '4984';     // Addons (Bedrock)
// Kategori per edisi ('' = semua kategori)
const CATS = {
  bedrock: { all: '', addons: CLASS, maps: '6913', skins: '6925', textures: '6929', scripts: '6940' },
  java: { all: '', mods: '6', modpacks: '4471', resourcepacks: '12', shaders: '6552', datapacks: '6945', worlds: '17', plugins: '5' }
};

module.exports = async (req, res) => {
  const key = process.env.CF_API_KEY;
  if (!key) return res.status(500).json({ error: 'CF_API_KEY belum diset' });
  const { q = '', sort = '2', index = '0', ed = 'bedrock', cat = '' } = req.query;
  const e = ed === 'java' ? 'java' : 'bedrock';
  const c = Object.prototype.hasOwnProperty.call(CATS[e], cat) ? cat : (e === 'java' ? 'mods' : 'addons');
  const classId = CATS[e][c];
  const p = new URLSearchParams({
    gameId: e === 'java' ? JAVA : GAME, pageSize: '24',
    index: String(Math.max(0, parseInt(index) || 0)),
    sortField: String(parseInt(sort) || 2), sortOrder: 'desc'
  });
  if (classId) p.set('classId', classId);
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
  } catch (err) {
    res.status(502).json({ error: 'Gagal menghubungi CurseForge' });
  }
};
