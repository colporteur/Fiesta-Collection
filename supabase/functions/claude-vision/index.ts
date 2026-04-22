// Supabase Edge Function: claude-vision
// ---------------------------------------------------------
// Phase 2 feature. This is a thin proxy that accepts an image
// (as a base64 data URL or a signed Supabase Storage URL), calls
// Anthropic's Messages API with vision, and returns structured
// suggestions to pre-fill the Add Piece form.
//
// The Anthropic API key lives ONLY as a Supabase secret — it is
// never shipped to the browser. Enforces auth so random callers
// can't run up your bill.
//
// Deploy:
//   supabase functions deploy claude-vision --no-verify-jwt=false
//   supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
//
// The frontend calls this via supabase.functions.invoke('claude-vision', { body: { imageUrl } })
// ---------------------------------------------------------

// deno-lint-ignore-file
import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'

const MODEL = 'claude-sonnet-4-6'

const SYSTEM = `You are an expert Fiestaware identifier.
Given a single photo, return your best guesses for:
- color name (from Homer Laughlin / Fiesta catalog)
- dish type (plate, bowl, pitcher, mug, etc.)
- likely era: "vintage" (pre-1986) or "post_1986"
- guessed_name: a short descriptive name the user could keep or edit
- is_retired (boolean best guess)
- is_limited_edition (boolean best guess)
- confidence: low | medium | high per field

Return ONLY minified JSON matching:
{"guessed_name":string,"color":string,"dish_type":string,"era":"vintage"|"post_1986","is_retired":boolean,"is_limited_edition":boolean,"confidence":{"color":string,"dish_type":string,"era":string}}

If the photo is not Fiestaware or you are unsure, set fields to null and confidence "low".`

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: cors() })
  }
  if (req.method !== 'POST') {
    return json({ error: 'POST only' }, 405)
  }

  // Supabase automatically verifies the JWT when --no-verify-jwt is false,
  // so we can trust that the caller is authenticated.

  let body: any
  try { body = await req.json() } catch { return json({ error: 'bad json' }, 400) }

  const imageUrl: string | undefined = body?.imageUrl
  const imageBase64: string | undefined = body?.imageBase64
  if (!imageUrl && !imageBase64) return json({ error: 'imageUrl or imageBase64 required' }, 400)

  const apiKey = Deno.env.get('ANTHROPIC_API_KEY')
  if (!apiKey) return json({ error: 'server missing ANTHROPIC_API_KEY' }, 500)

  const content: any[] = [
    { type: 'text', text: 'Identify this Fiestaware piece.' }
  ]
  if (imageBase64) {
    content.unshift({
      type: 'image',
      source: { type: 'base64', media_type: body.mediaType || 'image/jpeg', data: imageBase64 }
    })
  } else {
    content.unshift({
      type: 'image',
      source: { type: 'url', url: imageUrl }
    })
  }

  const resp = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 400,
      system: SYSTEM,
      messages: [{ role: 'user', content }]
    })
  })

  if (!resp.ok) {
    const text = await resp.text()
    return json({ error: 'anthropic error', detail: text }, 502)
  }
  const data = await resp.json()
  const text = (data?.content || []).map((c: any) => c.text || '').join('').trim()

  let parsed: any = null
  try { parsed = JSON.parse(text) } catch {
    // try to extract the first {...} blob
    const m = text.match(/\{[\s\S]*\}/)
    if (m) { try { parsed = JSON.parse(m[0]) } catch {} }
  }
  return json({ raw: text, suggestion: parsed })
})

function cors () {
  return {
    'access-control-allow-origin': '*',
    'access-control-allow-headers': 'authorization, x-client-info, apikey, content-type',
    'access-control-allow-methods': 'POST, OPTIONS'
  }
}
function json (obj: unknown, status = 200) {
  return new Response(JSON.stringify(obj), {
    status, headers: { 'content-type': 'application/json', ...cors() }
  })
}
