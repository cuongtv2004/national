import { useState } from 'react'
import { html } from '../html.js'
import { LETTER_SOUNDS } from '../utils/letters.js'
import { playLetter } from '../utils/letterSounds.js'

export function LetterScene({ q }) {
  return html`<div class="text-center">
    <span class="font-letter text-8xl leading-none inline-block bg-ink text-ground rounded-card px-8 py-6">${q.shown}</span>
  </div>`
}

// Không có tiếng thì bố mẹ chạm để xem âm cần đọc cho bé.
export function ListenScene({ q, canHear }) {
  const [open, setOpen] = useState(false)
  if (canHear) {
    return html`<div class="text-center">
      <button onClick=${() => playLetter(q.answer)} aria-label="Nghe lại chữ" class="w-32 h-32 rounded-full bg-accent text-6xl hover:scale-105 transition-transform">🔊</button>
    </div>`
  }
  return html`<div class="text-center">
    <button onClick=${() => setOpen(!open)} class="bg-surface-2 rounded-card px-6 py-5 text-lg font-semibold">
      ${open ? html`👨‍👩‍👧 Bố mẹ đọc to: <b class="text-accent">“${LETTER_SOUNDS[q.answer]}”</b>` : '👨‍👩‍👧 Bố mẹ chạm để xem âm cần đọc'}
    </button>
  </div>`
}

export function WordScene({ q, solved }) {
  return html`<div class="text-center">
    <div class="text-8xl leading-tight" role="img" aria-label=${q.word}>${q.emoji}</div>
    <div class="font-letter text-5xl leading-tight mt-2">
      <span class=${solved ? 'text-green-300' : 'text-accent'}>${solved ? q.answer : '_'}</span>${q.word.slice(1)}
    </div>
  </div>`
}
