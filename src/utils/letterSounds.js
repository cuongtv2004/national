// Tiếng đọc chữ cái do bố mẹ thu âm. Hai nguồn, ưu tiên theo thứ tự:
//   1. bản thu trên máy này (localStorage)
//   2. data/letter-sounds.json trong repo, dùng chung cho mọi máy
// Chữ chưa có bản thu thì dùng giọng máy (nếu máy có giọng Việt).
// Dạng dữ liệu: { "b": "data:audio/mp4;base64,..." }
import { useEffect, useState } from 'react'
import { LETTERS, LETTER_SOUNDS } from './letters.js'
import { speakVi, stopSpeaking } from './speakVi.js'

const KEY = 'letter_sounds'
const listeners = new Set()
let shared = {}
let local = clean(readLocal())
let loading = null
let player = null

function readLocal() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}')
  } catch {
    return {}
  }
}

// Chỉ giữ chữ cái hợp lệ kèm dữ liệu âm thanh.
export function clean(data) {
  const out = {}
  for (const l of LETTERS) {
    if (typeof data?.[l] === 'string' && data[l].startsWith('data:audio/')) out[l] = data[l]
  }
  return out
}

const notify = () => listeners.forEach((f) => f())

export function loadLetterSounds() {
  loading ||= fetch('./data/letter-sounds.json')
    .then((r) => (r.ok ? r.json() : {}))
    .then((d) => {
      shared = clean(d)
      notify()
    })
    .catch(() => {})
  return loading
}

export const allSounds = () => ({ ...shared, ...local })
export const localSounds = () => local
export const hasRecording = (letter) => letter in local || letter in shared

// Trả về false nếu không lưu được (bộ nhớ trình duyệt đầy hoặc bị chặn).
export function saveLocalSounds(changes) {
  const next = { ...local, ...changes }
  for (const l of Object.keys(next)) if (!next[l]) delete next[l]
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    return false
  }
  local = next
  notify()
  return true
}

export function stopSound() {
  player?.pause()
  stopSpeaking()
}

export function playLetter(letter) {
  stopSound()
  const src = local[letter] || shared[letter]
  if (!src) return speakVi(LETTER_SOUNDS[letter])
  player ||= new Audio() // dùng lại một thẻ để iPhone không chặn tiếng ở các câu sau
  player.src = src
  player.play().catch(() => {})
}

// Vẽ lại khi bản thu thay đổi hoặc vừa tải xong.
export function useLetterSounds() {
  const [, bump] = useState(0)
  useEffect(() => {
    const f = () => bump((n) => n + 1)
    listeners.add(f)
    loadLetterSounds()
    return () => listeners.delete(f)
  }, [])
}
