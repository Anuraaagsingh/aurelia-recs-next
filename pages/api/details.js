export default async function handler(req, res) {
  try {
    const TMDB = process.env.TMDB_API_KEY;
    const OMDB = process.env.OMDB_API_KEY;
    if(!TMDB) return res.status(500).json({ error: 'Missing TMDB_API_KEY' });
    const { tmdbId, mediaType='movie' } = req.query;
    const url = `https://api.themoviedb.org/3/${mediaType}/${tmdbId}?api_key=${TMDB}&language=en-US&append_to_response=videos,external_ids`;
    const r = await fetch(url);
    const details = await r.json();
    let imdbRating = null; let rotten = null;
    if(details && details.external_ids && details.external_ids.imdb_id && OMDB){
      const omdbUrl = `https://www.omdbapi.com/?i=${details.external_ids.imdb_id}&apikey=${OMDB}`;
      const o = await fetch(omdbUrl).then(r=>r.json());
      if(o && o.Response === 'True'){ imdbRating = o.imdbRating || null; if(o.Ratings){ const rt = o.Ratings.find(x=>x.Source==='Rotten Tomatoes'); if(rt) rotten = rt.Value; } }
    }
    let trailerUrl = null;
    if(details && details.videos && details.videos.results && details.videos.results.length){
      const yt = details.videos.results.find(v=>v.site==='YouTube' && v.type==='Trailer') || details.videos.results[0];
      if(yt) trailerUrl = `https://www.youtube.com/watch?v=${yt.key}`;
    }
    const out = { id: details.id, title: details.title || details.name, poster_path: details.poster_path, imdb: imdbRating, rotten: rotten, trailer: trailerUrl, tmdb: details };
    res.status(200).json(out);
  } catch(err) {
    res.status(500).json({ error: err.message });
  }
}
