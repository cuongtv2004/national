import { html } from '../html.js'
import { ask } from '../utils/voice.js'

export function LetterScene({ q }) {
  return html`<div class="text-center">
    <span class="font-letter text-8xl leading-none inline-block bg-ink text-ground rounded-card px-8 py-6">${q.shown}</span>
  </div>`
}

export function ListenScene({ q, hinted, solved }) {
  return html`<div class="text-center">
    <button onClick=${() => ask(q)} aria-label="Nghe lại" class="w-32 h-32 rounded-full bg-accent text-6xl hover:scale-105 transition-transform">🔊</button>
    ${q.lang === 'en'
      ? html`<div class="font-letter text-3xl min-h-[2.75rem] mt-2">${solved || hinted ? q.say : ''}</div>`
      : null}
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
