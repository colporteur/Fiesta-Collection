import { supabase } from './supabase'

const BUCKET = 'photos'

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

export async function uploadPhoto (file) {
  const blob = await compressImage(file)
  const ext = 'jpg'
  const name = `${crypto.randomUUID()}.${ext}`
  const path = `collection/${name}`
  const { error } = await supabase.storage.from(BUCKET).upload(path, blob, {
    contentType: 'image/jpeg',
    upsert: false
  })
  if (error) throw error
  return path
}

export function publicUrlForPath (path) {
  if (!path) return null
  // Bucket is private; we use signed URLs. But signed URLs expire, so we
  // generate them on demand in a component. This is a placeholder for
  // places that want a stable-ish URL.
  return path
}

export async function signedUrl (path, { expires = 60 * 60 } = {}) {
  if (!path) return null
  const { data, error } = await supabase.storage.from(BUCKET).createSignedUrl(path, expires)
  if (error) { console.error(error); return null }
  return data?.signedUrl || null
}

export async function deletePhoto (path) {
  if (!path) return
  await supabase.storage.from(BUCKET).remove([path])
}
