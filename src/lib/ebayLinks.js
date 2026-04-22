// Builders for the three quick-lookup links the user wants.

const enc = (s) => encodeURIComponent((s || '').trim()).replace(/%20/g, '+')

export function ebaySoldUrl (query) {
  const q = enc(query)
  return `https://www.ebay.com/sch/i.html?_nkw=${q}&_sacat=0&_from=R40&rt=nc&LH_Sold=1&LH_Complete=1`
}

// eBay Terapeak / Seller Hub Research. Date range computed dynamically to
// ~last 3 years up to today, which is the useful default.
export function ebayResearchUrl (query) {
  const q = enc(query)
  const end = Date.now()
  const start = end - (1095 * 24 * 60 * 60 * 1000) // 3 years
  return (
    `https://www.ebay.com/sh/research` +
    `?marketplace=EBAY-US` +
    `&keywords=${q}` +
    `&dayRange=1095` +
    `&endDate=${end}` +
    `&startDate=${start}` +
    `&categoryId=0&offset=0&limit=50&tabName=SOLD&tz=America%2FChicago`
  )
}

export function worthpointUrl (query) {
  const q = enc(query)
  return `https://www.worthpoint.com/inventory/search?categories=&query=${q}`
}
