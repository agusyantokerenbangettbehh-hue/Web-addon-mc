const BASE = 'https://api.curseforge.com/v1';
const REPO = /^[\w.-]+\/[\w.-]+$/;

// GET /api/updates?ids=1,2&gh=owner/repo,owner/repo2 -> file/rilis terbaru
module.exports = async (req, res) => {
  const ids = String(req.query.ids || '').split(',').map(Number).filter(n => n > 0).slice(0, 50);
  const repos = String(req.query.gh || '').split(',').filter(x => REPO.test(x)).slice(0, 10);
  const items = [];
  try {
    if (ids.length) {
      const key = process.env.CF_API_KEY;
      if (!key) return res.status(500).json({ error: 'CF_API_KEY belum diset' });
      const r = await fetch(BASE + '/mods', {
        method: 'POST',
        headers: { 'x-api-key': key, 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ modIds: ids })
      });
      if (r.ok) {
        const j = await r.json();
        (j.data || []).forEach(m => {
          const f = (m.latestFiles || []).slice().sort((a, b) => new Date(b.fileDate) - new Date(a.fileDate))[0];
          if (f) items.push({ id: String(m.id), fileId: f.id, fileName: f.displayName || f.fileName, fileDate: f.fileDate });
        });
      }
    }
    if (repos.length) {
      const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'addon-hub' };
      if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
      await Promise.all(repos.map(async repo => {
        try {
          const r = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers });
          if (!r.ok) return;
          const j = await r.json();
          items.push({ id: 'gh:' + repo, fileId: j.id, fileName: j.name || j.tag_name, fileDate: j.published_at });
        } catch (e) {}
      }));
    }
    res.setHeader('Cache-Control', 's-maxage=300');
    res.json({ items });
  } catch (e) {
    res.status(502).json({ error: 'Gagal mengecek update' });
  }
};
