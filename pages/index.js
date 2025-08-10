import { useEffect, useState } from 'react'
import Card from '../src/components/Card'
import Modal from '../src/components/Modal'

export default function Home(){
  const [picks,setPicks]=useState({movie:null,tv:null,anime:null})
  const [loading,setLoading]=useState(true)
  const [modal,setModal]=useState({open:false,details:null})
  const [query,setQuery]=useState('')
  const [genre,setGenre]=useState('')
  const [year,setYear]=useState('')
  const [results,setResults]=useState([])
  const [favorites,setFavorites]=useState(()=>{ try{ return JSON.parse(localStorage.getItem('aurelia:favs')||'[]') }catch{ return [] } })

  useEffect(()=>{ loadRandom() },[])

  async function loadRandom(){
    setLoading(true)
    try{
      const r=await fetch('/api/random')
      if(!r.ok) throw new Error('random failed')
      const j=await r.json()
      setPicks(j)
    }catch(e){ console.error(e) }
    setLoading(false)
  }

  async function openDetails(item, mediaType){
    if(!item) return
    const id = item.id || item.tmdb_id || item.movie_id
    const r = await fetch(`/api/details?tmdbId=${id}&mediaType=${mediaType}`)
    if(!r.ok){ console.error('details failed'); return }
    const j = await r.json()
    setModal({open:true,details:j})
  }

  function toggleFav(item, mediaType){
    const key = `${mediaType}-${item.id}`
    const exists = favorites.find(f=>f.key===key)
    let next
    if(exists) next = favorites.filter(f=>f.key!==key)
    else next = [...favorites,{key,item:{...item,mediaType}}]
    setFavorites(next)
    localStorage.setItem('aurelia:favs',JSON.stringify(next))
  }

  useEffect(()=>{ let t; if(query.length>2){ t=setTimeout(async ()=>{ const q = new URLSearchParams({q:query,genre,year}); const r = await fetch('/api/search?'+q.toString()); if(r.ok){ const j=await r.json(); setResults(j) } },300) } else setResults([]); return ()=>clearTimeout(t) },[query,genre,year])

  return (
    <div className="container">
      <div className="header">
        <div>
          <div className="title">Aurelia Recs</div>
          <div className="small">Movie · TV · Anime</div>
        </div>
        <div className="searchRow">
          <input placeholder="Search titles..." value={query} onChange={e=>setQuery(e.target.value)} className="glass" style={{padding:'8px 12px'}} />
          <input placeholder="Genre" value={genre} onChange={e=>setGenre(e.target.value)} className="glass" style={{padding:'8px 12px',width:120}} />
          <input placeholder="Year" value={year} onChange={e=>setYear(e.target.value)} className="glass" style={{padding:'8px 12px',width:80}} />
          <button onClick={loadRandom} className="btn">Refresh</button>
        </div>
      </div>

      {query && results.length>0 ? (
        <div className="grid">
          {results.map(r=> <Card key={r.id} item={r} onOpen={()=>openDetails(r,r.media_type)} onFav={()=>toggleFav(r,r.media_type)} />)}
        </div>
      ) : (
        <div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16}}>
            <div className="glass" style={{padding:12}}>
              <div className="small">Movie</div>
              {loading? <div className="small">Loading…</div> : <Card item={picks.movie} onOpen={()=>openDetails(picks.movie,'movie')} onFav={()=>toggleFav(picks.movie,'movie')} />}
            </div>
            <div className="glass" style={{padding:12}}>
              <div className="small">TV Series</div>
              {loading? <div className="small">Loading…</div> : <Card item={picks.tv} onOpen={()=>openDetails(picks.tv,'tv')} onFav={()=>toggleFav(picks.tv,'tv')} />}
            </div>
            <div className="glass" style={{padding:12}}>
              <div className="small">Anime</div>
              {loading? <div className="small">Loading…</div> : <Card item={picks.anime} onOpen={()=>openDetails(picks.anime,'movie')} onFav={()=>toggleFav(picks.anime,'anime')} />}
            </div>
          </div>
        </div>
      )}

      <div className="footer">Favorites: {favorites.length}</div>

      {modal.open && <Modal details={modal.details} onClose={()=>setModal({open:false,details:null})} />}
    </div>
  )
}
