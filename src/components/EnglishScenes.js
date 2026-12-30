import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { html } from '../html.js'
import { speakEn, stopSpeaking } from '../utils/voice.js'

// Hình của một từ: ô màu, chữ số hoặc emoji.
export function WordPicture({ word, big }) {
  if (word.color) {
    return html`<span class=${`inline-block rounded-full border-4 border-ink/70 ${big ? 'w-40 h-40' : 'w-16 h-16'}`} style=${`background-color:${word.color}`}></span>`
  }
  return html`<span class=${`leading-tight ${big ? 'text-[9rem]' : 'text-6xl'} ${word.digit ? 'font-display font-extrabold' : ''}`}>${word.digit || word.emoji}</span>`
}

// Thẻ học từ: bé xem hình, nghe đọc, bấm mũi tên sang từ tiếp theo.
export function WordCards({ game, words, onDone }) {
  const [i, setI] = useState(0)
  const w = words[i]
  const last = i === words.length - 1

  useEffect(() => {
    speakEn(w.en)
  }, [i])
  useEffect(() => stopSpeaking, [])

  const arrow = 'w-20 h-20 rounded-full text-4xl font-bold flex items-center justify-center hover:scale-105 transition-transform'
  return html`
    <div class="max-w-md mx-auto px-4 py-4">
      <div class="flex items-center justify-between mb-4">
        <${Link} to=${`/hoc/${game.id}`} aria-label="Thoát, chọn màn khác" class="w-11 h-11 rounded-full bg-surface-2 flex items-center justify-center text-xl">✕<//>
        <span class="text-muted font-bold text-sm">${i + 1}/${words.length}</span>
      </div>
      <button key=${i} onClick=${() => speakEn(w.en)} aria-label=${`Nghe từ ${w.en}`} class="w-full rounded-card bg-surface border-4 border-white/10 p-5 text-center animate-fade-up">
        <span class="h-48 flex items-center justify-center"><${WordPicture} word=${w} big=${true} /></span>
        <span class="block font-letter text-5xl leading-tight">${w.en}</span>
        <span class="block text-muted text-lg mt-1">${w.vi}</span>
        <span class="inline-block mt-3 text-4xl" aria-hidden="true">🔊</span>
      </button>
      <div class="flex justify-between mt-5">
        <button onClick=${() => setI(i - 1)} disabled=${i === 0} aria-label="Từ trước" class=${`${arrow} bg-surface-2 disabled:opacity-30`}>←</button>
        <button onClick=${() => (last ? onDone() : setI(i + 1))} aria-label=${last ? 'Hoàn thành' : 'Từ tiếp theo'} class=${`${arrow} bg-accent text-ground`}>${last ? '✓' : '→'}</button>
      </div>
    </div>
  `
}
