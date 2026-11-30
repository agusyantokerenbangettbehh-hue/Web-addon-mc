// Cari repo addon Bedrock di GitHub lewat topic. Ubah topic lewat env GH_TOPICS (pisahkan koma).
const TOPICS = (process.env.GH_TOPICS || 'minecraft-bedrock-addon,mcaddon,minecraft-addon,minecraft-bedrock').split(',').map(t => t.trim()).filter(Boolean);

module.exports = async (req, res) => {
  const { q = '', sort = '2', index = '0' } = req.query;
  const page = Math.floor((parseInt(index) || 0) / 24) + 1;
  const topics = '(' + TOPICS.map(t => 'topic:' + t).join(' OR ') + ')';
  const query = (q ? String(q).slice(0, 80).replace(/[:()]/g, ' ') + ' ' : '') + topics + ' fork:false';
  const p = new URLSearchParams({ q: query, sort: sort === '3' ? 'updated' : 'stars', order: 'desc', per_page: '24', page: String(Math.min(page, 40)) });
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'addon-hub' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
  try {
    const r = await fetch('https://api.github.com/search/repositories?' + p, { headers });
    if (r.status === 403 || r.status === 429) return res.status(429).json({ error: 'kuota GitHub habis, set GITHUB_TOKEN di Vercel' });
    if (!r.ok) return res.status(r.status).json({ error: 'GitHub error ' + r.status });
    const j = await r.json();
    const items = (j.items || []).map(m => ({
      id: 'gh:' + m.full_name, repo: m.full_name, name: m.name, summary: m.description || 'Tanpa deskripsi.',
      author: m.owner && m.owner.login, logo: m.owner && m.owner.avatar_url,
      stars: m.stargazers_count, updated: m.pushed_at, url: m.html_url
    }));
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=1200');
    res.json({ items, total: Math.min(j.total_count || 0, 960) });
  } catch (e) {
    res.status(502).json({ error: 'Gagal menghubungi GitHub' });
  }
};
