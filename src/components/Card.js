export default function Card({item,onOpen,onFav}){
  if(!item) return <div className="card glass">No item</div>
  const title = item.title || item.name || item.original_title
  const date = (item.release_date||item.first_air_date||'').slice(0,4)
  const img = item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : ''
  return (
    <div className="card" onClick={onOpen} style={{cursor:'pointer'}}>
      <img src={img} alt={title} />
      <div className="meta">
        <div>
          <div style={{fontWeight:600}}>{title}</div>
          <div className="small">{date}</div>
        </div>
        <button onClick={(e)=>{e.stopPropagation(); onFav()}} style={{background:'transparent',border:'none',color:'#f59e0b',cursor:'pointer'}}>★</button>
      </div>
    </div>
  )
}
