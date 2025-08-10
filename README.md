Aurelia Next Recs — Next.js scaffold (Vercel-ready)

How to use:
1. Copy .env.example to .env.local and add TMDB_API_KEY (required) and OMDB_API_KEY (optional).
2. Install deps: npm install
3. Run dev: npm run dev
4. Deploy to Vercel: push to GitHub and connect. Vercel will run build automatically.

API endpoints (serverless, in pages/api/):
- GET /api/random -> returns { movie, tv, anime }
- GET /api/details?tmdbId=...&mediaType=movie|tv -> returns consolidated details including trailer and imdb/rt via OMDb (if configured)
- GET /api/search?q=...&year=...&genre=... -> returns search results

Frontend features:
- Welcome picks (movie/tv/anime), Refresh button
- Search, genre/year filters
- Favorites saved to localStorage
