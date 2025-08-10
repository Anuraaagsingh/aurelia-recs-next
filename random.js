export default async function handler(req, res) {
  try {
    const TMDB = process.env.TMDB_API_KEY;
    if(!TMDB) return res.status(500).json({ error: 'Missing TMDB_API_KEY' });
    const pick = async (path, params='') => {
      const url = `https://api.themoviedb.org/3/${path}?api_key=${TMDB}&language=en-US&sort_by=popularity.desc&include_adult=false${params}`;
      const r = await fetch(url);
      const j = await r.json();
      const items = j.results || [];
      if(items.length===0) return null;
      return items[Math.floor(Math.random()*items.length)];
    };
    const movie = await pick('discover/movie', '&primary_release_date.gte=2000-01-01');
    const tv = await pick('discover/tv');
    const anime = await pick('discover/movie', '&with_genres=16');
    res.status(200).json({ movie, tv, anime });
  } catch(err) {
    res.status(500).json({ error: err.message });
  }
}
