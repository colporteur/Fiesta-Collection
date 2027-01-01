import { supabase } from './supabase'

// Photos live in the `photos` table as text. They are already shrunk to a few
// hundred KB, so this needs no separate file storage.

// Resize + compress an image file to a reasonable size before uploading.
// Long-edge 1600px, JPEG quality 0.82 — good enough for thumbnails and detail views.
export async function compressImage (file, { maxEdge = 1600, quality = 0.82 } = {}) {
  const img = await new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const el = new Image()
    el.onload = () => { URL.revokeObjectURL(url); resolve(el) }
    el.onerror = (e) => { URL.revokeObjectURL(url); reject(e) }
    el.src = url
  })
  const scale = Math.min(1, maxEdge / Math.max(img.width, img.height))
  const w = Math.round(img.width * scale)
  const h = Math.round(img.height * scale)
  const canvas = document.createElement('canvas')
  canvas.width = w; canvas.height = h
  const ctx = canvas.getContext('2d')
  ctx.drawImage(img, 0, 0, w, h)
  const blob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', quality))
  return blob
}

function toBase64 (blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(String(r.result).split(',')[1])
    r.onerror = () => reject(r.error)
    r.readAsDataURL(blob)
  })
}

export async function uploadPhoto (file) {
  const blob = await compressImage(file)
  const path = `collection/${crypto.randomUUID()}.jpg`
  const { error } = await supabase
    .from('photos')
    .insert({ path, content_type: 'image/jpeg', data: await toBase64(blob) })
  if (error) throw error
  return path
}

// Photos never change once saved, so each one is fetched once per visit.
const loaded = new Map()

// Returns an address the page can show. (The name is from the Supabase days.)
export function signedUrl (path) {
  if (!path) return Promise.resolve(null)
  if (!loaded.has(path)) {
    loaded.set(path, (async () => {
      const { data, error } = await supabase
        .from('photos').select('content_type, data').eq('path', path).maybeSingle()
      if (error || !data) {
        if (error) console.error(error)
        loaded.delete(path)
        return null
      }
      return `data:${data.content_type};base64,${data.data}`
    })())
  }
  return loaded.get(path)
}

export async function deletePhoto (path) {
  if (!path) return
  loaded.delete(path)
  const { error } = await supabase.from('photos').delete().eq('path', path)
  if (error) throw error
}
