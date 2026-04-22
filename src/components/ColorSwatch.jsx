import { hexFor } from '../lib/fiestaColors'

export default function ColorSwatch ({ name, size = 16, showName = false, className = '' }) {
  if (!name) return null
  const hex = hexFor(name)
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span
        aria-label={name}
        className="inline-block rounded-full border border-slate-300 dark:border-slate-700"
        style={{ width: size, height: size, backgroundColor: hex }}
      />
      {showName && <span className="text-xs">{name}</span>}
    </span>
  )
}
