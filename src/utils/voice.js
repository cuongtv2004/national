// Đọc cho bé chưa biết chữ, bằng file giọng Google tạo sẵn trong audio/vi/ và audio/en/.
// data/voice-vi.json, data/voice-en.json: { "câu cần đọc": "tên file" }. Thêm câu mới bằng scripts/make_voice.py.
// Câu chưa có file thì dùng giọng máy, nếu máy có giọng của tiếng đó.
import { canSpeak } from './speak.js'

const files = { vi: null, en: null }
let turn = 0 // câu đọc sau luôn thay câu đọc trước
const player = typeof Audio === 'undefined' ? null : new Audio() // dùng chung một thẻ để iPhone không chặn tiếng

const load = (lang) =>
  fetch(`./data/voice-${lang}.json`)
    .then((r) => (r.ok ? r.json() : {}))
    .catch(() => ({}))
    .then((d) => {
      files[lang] = d
    })
const ready = { vi: load('vi'), en: load('en') }

function speakWithDevice(text, lang) {
  try {
    if (!canSpeak) return
    const synth = window.speechSynthesis
    const voice = synth.getVoices().find((v) => v.lang.toLowerCase().split(/[-_]/)[0] === lang)
    if (!voice) return
    const u = new SpeechSynthesisUtterance(text)
    u.lang = voice.lang
    u.voice = voice
    u.rate = 0.9
    synth.speak(u)
  } catch {}
}

function play(text, lang) {
  if (files[lang][text] && player) {
    player.src = `./audio/${lang}/${files[lang][text]}`
    player.play().catch(() => {}) // trình duyệt chặn tự phát: bé bấm nút loa để nghe
    return
  }
  console.warn('Chưa có file giọng đọc:', text)
  speakWithDevice(text, lang)
}

function say(text, lang) {
  stopSpeaking()
  const id = turn
  if (files[lang]) play(text, lang)
  else ready[lang].then(() => id === turn && play(text, lang))
}

export const speakVi = (text) => say(text, 'vi')
export const speakEn = (text) => say(text, 'en')

// Đọc đề của một câu hỏi.
export const ask = (q) => say(q.say, q.lang || 'vi')

export function stopSpeaking() {
  turn++
  player?.pause()
  if (canSpeak) window.speechSynthesis.cancel()
}
