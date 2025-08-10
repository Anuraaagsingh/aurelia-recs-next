export default function Modal({details,onClose}){
  if(!details) return null
  const poster = details.poster_path ? `https://image.tmdb.org/t/p/w500${details.poster_path}` : ''
  return (
    <div style={{position:'fixed',inset:0,display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
      <div style={{position:'absolute',inset:0,background:'rgba(0,0,0,0.6)'}} onClick={onClose}></div>
      <div style={{position:'relative',zIndex:10,background:'#071028',padding:20,borderRadius:12,width:'min(900px,95%)',color:'#fff'}}>
        <button onClick={onClose} style={{position:'absolute',right:12,top:12,background:'transparent',border:'none',color:'#fff'}}>Close</button>
        <div style={{display:'flex',gap:16}}>
          <img src={poster} style={{width:180,borderRadius:8}} />
          <div>
            <h2 style={{margin:0}}>{details.title||details.name}</h2>
            <p style={{color:'rgba(255,255,255,0.8)'}}>{details.tmdb?.overview}</p>
            <div style={{display:'flex',gap:8,marginTop:12}}>
              <div style={{background:'rgba(255,255,255,0.04)',padding:8,borderRadius:8}}>IMDb<br/><strong>{details.imdb||'—'}</strong></div>
              <div style={{background:'rgba(255,255,255,0.04)',padding:8,borderRadius:8}}>Letterboxd<br/><strong>—</strong></div>
              <div style={{background:'rgba(255,255,255,0.04)',padding:8,borderRadius:8}}>RT<br/><strong>{details.rotten||'—'}</strong></div>
            </div>
            <div style={{marginTop:12}}>{details.trailer ? <a href={details.trailer} target="_blank" rel="noreferrer" style={{background:'#10b981',color:'#062b1f',padding:'8px 12px',borderRadius:8}}>Watch Trailer</a> : null}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
