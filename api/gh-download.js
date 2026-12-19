module.exports = async (req, res) => {
  const repo = String(req.query.repo || '');
  const edition = req.query.edition === 'java' ? 'java' : 'bedrock';
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return res.status(400).send('Bad request');

  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'addmod' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;

  const assetRegex = edition === 'java'
    ? /\.(jar|zip)$/i
    : /\.(mcaddon|mcpack|mcworld)$/i;

  try {
    const r = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers });
    if (r.ok) {
      const j = await r.json();
      const assets = j.assets || [];
      const match = assets.find(x => assetRegex.test(x.name))
        || assets.find(x => /\.(mcaddon|mcpack|mcworld|jar|zip)$/i.test(x.name));
      if (match && String(match.browser_download_url).startsWith('https://')) {
        return res.redirect(302, match.browser_download_url);
      }
    }
  } catch (e) {}

  res.redirect(302, `https://github.com/${repo}/releases`);
};
