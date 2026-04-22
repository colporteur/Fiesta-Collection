import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { signedUrl } from '../lib/photos'
import { assessedValue } from '../lib/db'
import ColorSwatch from './ColorSwatch.jsx'

export default function PieceCard ({ piece }) {
  const [thumb, setThumb] = useState(null)
  useEffect(() => {
    let alive = true
    if (piece?.photo_path) {
      signedUrl(piece.photo_path, { expires: 60 * 60 }).then((u) => alive && setThumb(u))
    }
    return () => { alive = false }
  }, [piece?.photo_path])

  const v = assessedValue(piece)

  return (
    <Link to={`/piece/${piece.id}`} className="card overflow-hidden hover:shadow-md transition-shadow">
      <div className="aspect-square bg-slate-100 dark:bg-slate-800 overflow-hidden">
        {thumb
          ? <img src={thumb} alt="" className="w-full h-full object-cover" />
          : <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">No photo</div>}
      </div>
      <div className="p-2 space-y-1">
        <div className="flex items-start gap-1.5">
          <div className="font-medium text-sm line-clamp-2 flex-1">{piece.name}</div>
          {piece.flag_to_sell && <span className="chip border-amber-400 text-amber-700 dark:text-amber-300">SELL</span>}
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          {piece.color && <ColorSwatch name={piece.color} size={10} showName />}
          {piece.dish_type && <span className="truncate">· {piece.dish_type}</span>}
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>Qty {piece.quantity ?? 1}</span>
          {v != null && <span>· ${v.toFixed(2)}</span>}
          {piece.era && <span>· {piece.era === 'vintage' ? 'Vintage' : 'Post-86'}</span>}
        </div>
      </div>
    </Link>
  )
}
