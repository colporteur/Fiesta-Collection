import { useEffect, useRef, useState } from 'react'
import { compressImage, signedUrl, uploadPhoto, deletePhoto } from '../lib/photos'

export default function PhotoUploader ({ value, onChange }) {
  // value = storage path (string) or null
  const [preview, setPreview] = useState(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)
  const fileRef = useRef(null)

  useEffect(() => {
    let alive = true
    if (value) {
      signedUrl(value, { expires: 60 * 60 }).then((url) => alive && setPreview(url))
    } else {
      setPreview(null)
    }
    return () => { alive = false }
  }, [value])

  async function onPick (e) {
    const f = e.target.files?.[0]
    if (!f) return
    setBusy(true); setErr(null)
    try {
      // show local preview immediately
      const localBlob = await compressImage(f)
      setPreview(URL.createObjectURL(localBlob))
      const path = await uploadPhoto(f)
      // if there was an old photo, remove it
      if (value && value !== path) { deletePhoto(value).catch(() => {}) }
      onChange(path)
    } catch (e) {
      console.error(e); setErr(e.message || 'Upload failed')
    } finally {
      setBusy(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  async function clear () {
    if (value) { deletePhoto(value).catch(() => {}) }
    onChange(null)
    setPreview(null)
  }

  return (
    <div className="space-y-2">
      <div className="aspect-square w-40 overflow-hidden rounded-md border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900 flex items-center justify-center">
        {preview
          ? <img src={preview} alt="" className="w-full h-full object-cover" />
          : <span className="text-xs text-slate-400">No photo</span>}
      </div>
      <div className="flex gap-2">
        <label className="btn cursor-pointer">
          {busy ? 'Uploading…' : (value ? 'Replace photo' : 'Add photo')}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={onPick}
            disabled={busy}
            className="hidden"
          />
        </label>
        {value && (
          <button type="button" className="btn-danger" onClick={clear} disabled={busy}>Remove</button>
        )}
      </div>
      {err && <p className="text-xs text-red-600">{err}</p>}
    </div>
  )
}
