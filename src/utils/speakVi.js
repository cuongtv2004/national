// Đọc tiếng Việt cho bé chưa biết chữ, bằng file giọng Google tạo sẵn trong audio/vi/.
// data/voice.json: { "câu cần đọc": "tên file" }. Thêm câu mới bằng scripts/make_voice.py.
// Câu chưa có file thì dùng giọng máy, nếu máy có giọng Việt.
import { canSpeak } from './speak.js'

let files = null
let turn = 0 // câu đọc sau luôn thay câu đọc trước
const player = typeof Audio === 'undefined' ? null : new Audio() // dùng chung một thẻ để iPhone không chặn tiếng

const ready = fetch('./data/voice.json')
  .then((r) => (r.ok ? r.json() : {}))
  .catch(() => ({}))
  .then((d) => {
    files = d
  })

function speakWithDevice(text) {
  try {
    if (!canSpeak) return
    const synth = window.speechSynthesis
    const voice = synth.getVoices().find((v) => /^vi([-_]|$)/i.test(v.lang))
    if (!voice) return
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'vi-VN'
    u.voice = voice
    u.rate = 0.9
    synth.speak(u)
  } catch {}
}

function play(text) {
  if (files[text] && player) {
    player.src = `./audio/vi/${files[text]}`
    player.play().catch(() => {}) // trình duyệt chặn tự phát: bé bấm nút loa để nghe
    return
  }
  console.warn('Chưa có file giọng đọc:', text)
  speakWithDevice(text)
}

export function speakVi(text) {
  stopSpeaking()
  const id = turn
  if (files) play(text)
  else ready.then(() => id === turn && play(text))
}

export function stopSpeaking() {
  turn++
  player?.pause()
  if (canSpeak) window.speechSynthesis.cancel()
}
