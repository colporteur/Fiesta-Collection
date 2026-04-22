import { ebayResearchUrl, ebaySoldUrl, worthpointUrl } from '../lib/ebayLinks'

export default function QuickLinks ({ query }) {
  if (!query) return null
  const targets = [
    { label: 'eBay Sold', url: ebaySoldUrl(query) },
    { label: 'eBay Research', url: ebayResearchUrl(query) },
    { label: 'Worthpoint', url: worthpointUrl(query) }
  ]
  return (
    <div className="flex flex-wrap gap-2">
      {targets.map((t) => (
        <a key={t.label} href={t.url} target="_blank" rel="noreferrer" className="btn">
          {t.label} ↗
        </a>
      ))}
    </div>
  )
}
