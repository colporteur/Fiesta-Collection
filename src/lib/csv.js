// Simple CSV serializer. Handles commas, quotes, and newlines in fields.
function esc (v) {
  if (v == null) return ''
  const s = String(v)
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`
  return s
}

export function piecesToCSV (pieces) {
  const headers = [
    'id','name','dish_type','color','condition','quantity',
    'era','is_retired','is_limited_edition','season','paired_colors',
    'memories','flag_to_sell',
    'acquisition_date','acquisition_price','acquisition_source',
    'location','markings',
    'assessed_value','latest_sold_price','latest_sold_date',
    'all_sold_prices_json',
    'photo_path','created_at','updated_at'
  ]
  const rows = pieces.map((p) => {
    const sp = Array.isArray(p.sold_prices) ? p.sold_prices : []
    const latest = [...sp].sort((a, b) => (b.date || '').localeCompare(a.date || ''))[0]
    return [
      p.id, p.name, p.dish_type, p.color, p.condition, p.quantity,
      p.era, p.is_retired, p.is_limited_edition, p.season,
      (p.paired_colors || []).join('; '),
      p.memories, p.flag_to_sell,
      p.acquisition_date, p.acquisition_price, p.acquisition_source,
      p.location, p.markings,
      p.assessed_value,
      latest?.price ?? '',
      latest?.date ?? '',
      JSON.stringify(sp),
      p.photo_path, p.created_at, p.updated_at
    ].map(esc).join(',')
  })
  return [headers.join(','), ...rows].join('\r\n')
}

export function downloadCSV (filename, csv) {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
