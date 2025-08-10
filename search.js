export default async function handler(req, res) {
  try {
    const TMDB = process.env.TMDB_API_KEY;
    if(!TMDB) return res.status(500).json({ error: 'Missing TMDB_API_KEY' });
    const { q='', year='', genre='' } = req.query;
    if(!q) return res.status(200).json([]);
    const searchUrl = `https://api.themoviedb.org/3/search/multi?api_key=${TMDB}&language=en-US&query=${encodeURIComponent(q)}&page=1&include_adult=false`;
    const r = await fetch(searchUrl);
    const j = await r.json();
    const results = (j.results || []).slice(0,24).filter(item=>{
      if(year){ const y=(item.release_date||item.first_air_date||'').slice(0,4); if(y && y !== year) return false; }
      if(genre){ const hay = (item.genre_ids || []).join(' ') + ' ' + (item.overview||'') + ' ' + (item.title||item.name||''); if(!hay.toLowerCase().includes(genre.toLowerCase())) return false; }
      return true;
    }).map(item=>({ id: item.id, title: item.title || item.name, poster_path: item.poster_path, media_type: item.media_type || (item.first_air_date? 'tv':'movie'), release_date: item.release_date || item.first_air_date }));
    res.status(200).json(results);
  } catch(err) {
    res.status(500).json({ error: err.message });
  }
}
