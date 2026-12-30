import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { html } from '../html.js'
import { LETTERS, LETTER_SOUNDS } from '../utils/letters.js'
import { allSounds, clean, hasRecording, localSounds, playLetter, saveLocalSounds, stopSound, useLetterSounds } from '../utils/letterSounds.js'

const MAX_MS = 2500
// AAC trong mp4 phát được trên cả iPhone lẫn Android; máy không hỗ trợ thì dùng loại mặc định.
const TYPES = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus']

const toDataUrl = (blob) =>
  new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(r.result)
    r.onerror = reject
    r.readAsDataURL(blob)
  })

export function RecordPage() {
  useLetterSounds()
  const [recording, setRecording] = useState(null) // chữ đang thu
  const [message, setMessage] = useState('')
  const stream = useRef(null)
  const recorder = useRef(null)
  const timer = useRef(null)
  const alive = useRef(true)

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
      clearTimeout(timer.current)
      stream.current?.getTracks().forEach((t) => t.stop()) // tắt micro khi rời trang
      stopSound()
    }
  }, [])

  function stop() {
    clearTimeout(timer.current)
    if (recorder.current?.state === 'recording') recorder.current.stop()
  }

  async function record(letter) {
    if (recording) return stop()
    setMessage('')
    stopSound()
    setRecording(letter)
    try {
      stream.current ||= await navigator.mediaDevices.getUserMedia({ audio: true })
      if (!alive.current) return stream.current.getTracks().forEach((t) => t.stop())
      const mimeType = TYPES.find((t) => MediaRecorder.isTypeSupported(t))
      const rec = new MediaRecorder(stream.current, { mimeType, audioBitsPerSecond: 48000 })
      const chunks = []
      rec.ondataavailable = (e) => chunks.push(e.data)
      rec.onstop = async () => {
        if (!alive.current) return
        const url = await toDataUrl(new Blob(chunks, { type: rec.mimeType.split(';')[0] }))
        setRecording(null)
        if (saveLocalSounds({ [letter]: url })) playLetter(letter)
        else setMessage('Không lưu được bản thu: bộ nhớ trình duyệt bị đầy hoặc đang ở chế độ ẩn danh.')
      }
      recorder.current = rec
      rec.start()
      timer.current = setTimeout(stop, MAX_MS)
    } catch {
      setRecording(null)
      setMessage('Chưa dùng được micro. Hãy cho phép trang này dùng micro rồi thử lại.')
    }
  }

  function download() {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(allSounds(), null, 1)], { type: 'application/json' }))
    a.download = 'letter-sounds.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }

  async function upload(e) {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    try {
      const data = clean(JSON.parse(await file.text()))
      const n = Object.keys(data).length
      if (!n) setMessage('File này không có bản thu nào.')
      else setMessage(saveLocalSounds(data) ? `Đã nạp ${n} chữ.` : 'Không lưu được: bộ nhớ trình duyệt bị đầy.')
    } catch {
      setMessage('Không đọc được file này.')
    }
  }

  const count = LETTERS.filter(hasRecording).length
  const btn = 'rounded-full bg-surface-2 px-5 py-3 font-display font-bold'

  return html`
    <div class="max-w-4xl mx-auto px-4 py-6">
      <${Link} to="/" class="inline-block py-2 text-muted hover:text-ink">← Trang chủ<//>
      <h1 class="font-display text-3xl font-extrabold text-center">Bố mẹ thu âm chữ cái 🎙️</h1>
      <p class="text-muted text-center max-w-xl mx-auto mt-2">
        Bấm nút đỏ rồi đọc to âm ghi trong ngoặc. Bấm lần nữa để dừng, hoặc máy tự dừng sau 2,5 giây. Bản thu được phát lại ngay để nghe thử.
      </p>
      <p class="text-center font-display text-xl font-bold my-4">Đã có ${count}/${LETTERS.length} chữ</p>
      <p class="min-h-[1.5rem] text-center text-accent font-semibold mb-3" role="status">${message}</p>

      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        ${LETTERS.map((l) => {
          const on = recording === l
          return html`<div key=${l} class=${`rounded-card bg-surface p-3 text-center border-2 ${on ? 'border-accent-2' : hasRecording(l) ? 'border-green-500' : 'border-transparent'}`}>
            <div class="font-letter text-5xl leading-tight">${l}</div>
            <div class="text-muted text-sm mb-2">(${LETTER_SOUNDS[l]})</div>
            <div class="flex justify-center gap-2">
              <button onClick=${() => record(l)} disabled=${recording && !on} aria-label=${on ? 'Dừng thu' : `Thu âm chữ ${l}`} class="w-11 h-11 rounded-full bg-accent-2 text-lg disabled:opacity-30">${on ? '⏹' : '🎙️'}</button>
              ${hasRecording(l) ? html`<button onClick=${() => playLetter(l)} disabled=${!!recording} aria-label=${`Nghe chữ ${l}`} class="w-11 h-11 rounded-full bg-surface-2 text-lg disabled:opacity-30">▶️</button>` : null}
              ${l in localSounds() ? html`<button onClick=${() => saveLocalSounds({ [l]: null })} disabled=${!!recording} aria-label=${`Xóa bản thu chữ ${l}`} class="w-11 h-11 rounded-full bg-surface-2 text-lg disabled:opacity-30">🗑️</button>` : null}
            </div>
          </div>`
        })}
      </div>

      <div class="bg-surface rounded-card p-5 mt-8">
        <h2 class="font-display text-xl font-bold">Dùng trên máy khác</h2>
        <p class="text-muted text-sm mt-1 mb-4">
          Bản thu chỉ nằm trên máy này. Tải file về rồi nạp vào máy của bé, hoặc chép đè lên <code>data/letter-sounds.json</code> trong mã nguồn để mọi máy đều nghe được (khi đó ai vào trang cũng nghe được giọng này).
        </p>
        <div class="flex flex-wrap gap-3">
          <button onClick=${download} disabled=${!count} class=${`${btn} disabled:opacity-40`}>⬇️ Tải file bản thu</button>
          <label class=${`${btn} cursor-pointer`}>⬆️ Nạp file bản thu<input type="file" accept=".json,application/json" onChange=${upload} class="sr-only" /></label>
        </div>
      </div>
    </div>
  `
}
