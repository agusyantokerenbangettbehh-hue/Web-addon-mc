module.exports = async (req, res) => {
  const repo = String(req.query.repo || '');
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return res.status(400).send('Bad request');
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'addon-hub' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
  try {
    const r = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers });
    if (r.ok) {
      const j = await r.json();
      const a = (j.assets || []).find(x => /\.(mcaddon|mcpack)$/i.test(x.name));
      if (a && String(a.browser_download_url).startsWith('https://')) return res.redirect(302, a.browser_download_url);
    }
  } catch (e) {}
  // Tidak ada file addon di rilis terbaru -> buka halaman rilis repo
  res.redirect(302, `https://github.com/${repo}/releases`);
};
