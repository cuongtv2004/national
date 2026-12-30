// Đọc đề bằng tiếng Việt cho bé chưa biết chữ.
// Chỉ đọc khi máy có giọng Việt: giọng nước khác đọc tiếng Việt nghe rất sai.
import { useEffect, useState } from 'react'
import { canSpeak } from './speak.js'

const isVi = (v) => /^vi([-_]|$)/i.test(v.lang)

// 'yes' | 'no' | 'unknown' (trình duyệt chưa tải xong danh sách giọng)
export function viVoiceStatus() {
  if (!canSpeak) return 'no'
  const voices = window.speechSynthesis.getVoices()
  if (!voices.length) return 'unknown'
  return voices.some(isVi) ? 'yes' : 'no'
}

export function speakVi(text) {
  try {
    if (viVoiceStatus() === 'no') return
    const synth = window.speechSynthesis
    synth.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'vi-VN'
    const voice = synth.getVoices().find(isVi)
    if (voice) u.voice = voice
    u.rate = 0.9
    synth.speak(u)
  } catch {}
}

export function stopSpeaking() {
  try {
    if (canSpeak) window.speechSynthesis.cancel()
  } catch {}
}

export function useViVoice() {
  const [status, setStatus] = useState(viVoiceStatus)
  useEffect(() => {
    if (!canSpeak) return
    const synth = window.speechSynthesis
    const update = () => setStatus(viVoiceStatus())
    update()
    synth.addEventListener?.('voiceschanged', update)
    return () => synth.removeEventListener?.('voiceschanged', update)
  }, [])
  return status
}
