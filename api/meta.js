// Buka /api/meta buat cek gameId & classId yang benar. Hapus file ini kalau sudah beres.
const BASE = 'https://api.curseforge.com/v1';
module.exports = async (req, res) => {
  const key = process.env.CF_API_KEY;
  if (!key) return res.status(500).json({ error: 'CF_API_KEY belum diset' });
  const h = { 'x-api-key': key, Accept: 'application/json' };
  const gameId = req.query.gameId || process.env.CF_GAME_ID || '78022';
  const [games, classes] = await Promise.all([
    fetch(`${BASE}/games`, { headers: h }).then(r => r.json()),
    fetch(`${BASE}/categories?gameId=${gameId}&classesOnly=true`, { headers: h }).then(r => r.json())
  ]);
  res.json({
    games: (games.data || []).filter(g => /minecraft/i.test(g.name)).map(g => ({ id: g.id, name: g.name })),
    classesForGame: (classes.data || []).map(c => ({ id: c.id, name: c.name, slug: c.slug }))
  });
};
