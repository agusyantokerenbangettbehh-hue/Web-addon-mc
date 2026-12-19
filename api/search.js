const BASE = 'https://api.curseforge.com/v1';

const BEDROCK_GAME = process.env.CF_GAME_ID || '78022';
const BEDROCK_CLASS = process.env.CF_CLASS_ID || '4984';
const JAVA_GAME = process.env.CF_JAVA_GAME_ID || '432';

const CATS_BY_EDITION = {
  bedrock: {
    all: '',
    addons: BEDROCK_CLASS,
    textures: '6929',
    maps: '6913',
    skins: '6925',
    scripts: '6940'
  },
  java: {
    all: '',
    mods: process.env.CF_JAVA_MODS_CLASS_ID || '6',
    textures: process.env.CF_JAVA_RESOURCE_CLASS_ID || '12',
    shaders: process.env.CF_JAVA_SHADERS_CLASS_ID || '6552',
    maps: process.env.CF_JAVA_WORLDS_CLASS_ID || '17',
    modpacks: process.env.CF_JAVA_MODPACKS_CLASS_ID || '4471',
    datapacks: process.env.CF_JAVA_DATAPACKS_CLASS_ID || '6945'
  }
};

// ModLoaderType enum resmi CurseForge API
const LOADER_IDS = {
  forge: '1',
  fabric: '4',
  quilt: '5',
  neoforge: '6'
};

module.exports = async (req, res) => {
  const key = process.env.CF_API_KEY;
  if (!key) return res.status(500).json({ error: 'CF_API_KEY belum diset di server' });

  const edition = req.query.edition === 'java' ? 'java' : 'bedrock';
  const defaultCat = edition === 'java' ? 'mods' : 'addons';
  const { q = '', sort = '2', index = '0', cat = defaultCat, version = '', loader = '' } = req.query;

  const gameId = edition === 'java' ? JAVA_GAME : BEDROCK_GAME;
  const catMap = CATS_BY_EDITION[edition];
  const classId = Object.prototype.hasOwnProperty.call(catMap, cat) ? catMap[cat] : catMap[defaultCat];

  const p = new URLSearchParams({
    gameId,
    pageSize: '24',
    index: String(Math.max(0, parseInt(index, 10) || 0)),
    sortField: String(parseInt(sort, 10) || 2),
    sortOrder: 'desc'
  });
  if (classId) p.set('classId', classId);
  if (q) p.set('searchFilter', String(q).slice(0, 80));

  const cleanVer = String(version || '').trim();
  if (/^\d+\.\d+(\.\d+)?$/.test(cleanVer)) {
    p.set('gameVersion', cleanVer);
  }

  const cleanLoader = String(loader || '').toLowerCase().trim();
  if (edition === 'java' && Object.prototype.hasOwnProperty.call(LOADER_IDS, cleanLoader)) {
    p.set('modLoaderType', LOADER_IDS[cleanLoader]);
  }

  try {
    const r = await fetch(`${BASE}/mods/search?${p}`, {
      headers: { 'x-api-key': key, Accept: 'application/json' }
    });
    if (!r.ok) return res.status(r.status).json({ error: 'CurseForge error ' + r.status });
    const j = await r.json();
    const items = (j.data || []).map(m => ({
      id: m.id,
      name: m.name,
      summary: m.summary || 'Tanpa deskripsi.',
      author: (m.authors && m.authors[0] && m.authors[0].name) || '',
      logo: m.logo && (m.logo.thumbnailUrl || m.logo.url),
      downloads: m.downloadCount,
      updated: m.dateModified,
      url: m.links && m.links.websiteUrl,
      edition
    }));
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    res.json({ items, total: j.pagination ? j.pagination.totalCount : items.length, edition });
  } catch (e) {
    res.status(502).json({ error: 'Gagal menghubungi CurseForge' });
  }
};
