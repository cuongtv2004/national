import { useState } from 'react'
import { html } from '../html.js'
import { speakVi } from '../utils/speakVi.js'

// Nhóm hình, mỗi hàng tối đa 5 để bé dễ đếm. crossed: số hình cuối bị gạch đi.
export function ItemGroup({ emoji, count, crossed = 0, numbered = false, size = 'text-3xl sm:text-4xl' }) {
  return html`
    <span class="inline-grid gap-0.5 sm:gap-1" style=${`grid-template-columns:repeat(${Math.min(count, 5)}, auto)`}>
      ${Array.from({ length: count }, (_, i) => {
        const gone = i >= count - crossed
        return html`<span key=${i} class=${`relative leading-tight text-center ${size}`}>
          <span class=${gone ? 'opacity-30' : ''}>${emoji}</span>
          ${gone ? html`<span class="absolute inset-0 flex items-center justify-center text-accent-2 font-bold">✕</span>` : null}
          ${numbered && !gone ? html`<span class="block text-base font-display font-bold text-accent">${i + 1}</span>` : null}
        </span>`
      })}
    </span>
  `
}

// Bé chạm vào từng hình để đánh số khi đếm; khi có gợi ý thì đánh số hết.
export function CountScene({ q, hinted }) {
  const [tapped, setTapped] = useState([])
  const targets = q.items.map((e, i) => (e === q.target ? i : -1)).filter((i) => i >= 0)
  const order = hinted ? targets : tapped

  function tap(i) {
    if (hinted || q.items[i] !== q.target || tapped.includes(i)) return
    speakVi(String(tapped.length + 1))
    setTapped((cur) => (cur.includes(i) ? cur : [...cur, i]))
  }

  return html`
    <div class="flex flex-wrap justify-center max-w-md mx-auto">
      ${q.items.map((e, i) => {
        const n = order.indexOf(i) + 1
        return html`<button key=${i} onClick=${() => tap(i)} aria-label=${n ? `${e} số ${n}` : e} class="relative w-1/5 text-4xl sm:text-5xl py-2 leading-tight">
          <span class=${hinted && e !== q.target ? 'opacity-25' : ''}>${e}</span>
          ${n
            ? html`<span class="absolute bottom-0 right-0 sm:right-2 w-7 h-7 rounded-full bg-accent text-ground text-base font-display font-bold flex items-center justify-center animate-bounce-in">${n}</span>`
            : null}
        </button>`
      })}
    </div>
  `
}

export function MathScene({ q, hinted, solved }) {
  const text = solved ? q.prompt.replace('?', q.answer) : q.prompt
  return html`
    <div class="text-center">
      <div class="font-display font-extrabold text-6xl leading-tight">${text}</div>
      ${q.showItems || hinted
        ? html`<div class="mt-3 flex items-center justify-center gap-2 sm:gap-5">
            ${q.op === '+'
              ? html`<${ItemGroup} emoji=${q.emoji} count=${q.a} size="text-xl sm:text-4xl" />
                  <span class="font-display text-3xl font-bold text-accent">+</span>
                  <${ItemGroup} emoji=${q.emoji} count=${q.b} size="text-xl sm:text-4xl" />`
              : html`<${ItemGroup} emoji=${q.emoji} count=${q.a} crossed=${q.b} />`}
          </div>`
        : null}
    </div>
  `
}

// Đoàn tàu: mỗi toa một hình. Khi gợi ý, các nhóm lặp lại được tô hai màu xen kẽ.
export function PatternScene({ q, hinted, solved }) {
  const cells = [...q.cells, solved ? String(q.answer) : '?']
  return html`
    <div class="flex items-end justify-center gap-1 max-w-2xl mx-auto">
      ${cells.map((c, i) => {
        const last = i === cells.length - 1
        const grouped = hinted && q.period
        const bg = grouped && Math.floor(i / q.period) % 2 ? 'bg-violet-500/60' : grouped ? 'bg-sky-500/60' : 'bg-surface-2'
        return html`<div key=${i} class="flex-1 min-w-0 max-w-[76px]">
          <div class=${`aspect-square rounded-lg flex items-center justify-center font-display font-bold text-2xl sm:text-4xl leading-none border-2 ${bg} ${
            last ? 'border-accent text-accent' : 'border-transparent'
          }`}>${c}</div>
          <div class="flex justify-around px-1 mt-1" aria-hidden="true">
            <span class="w-2.5 h-2.5 rounded-full bg-muted"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-muted"></span>
          </div>
        </div>`
      })}
    </div>
  `
}

// Kéo co: mỗi câu đúng kéo voi lại gần vũng nước. Bé không bao giờ bị kéo lùi.
export function TugScene({ done, total }) {
  const won = done >= total
  return html`
    <div class="relative h-24 sm:h-28 mb-4 rounded-card overflow-hidden bg-gradient-to-b from-sky-400 to-sky-200" role="img" aria-label=${`Đã kéo được ${done} trên ${total}`}>
      <div class="absolute inset-x-0 bottom-0 h-8 bg-green-500"></div>
      <div class="absolute bottom-1 h-5 rounded-[50%] bg-blue-500" style="left:54%;width:20%"></div>
      <div class="absolute bottom-3 flex items-end transition-all duration-700" style=${`width:68%;left:${30 - (28 * done) / total}%`}>
        <span class="text-5xl leading-none">👧</span>
        <span class="flex-1 h-1.5 mb-4 -mx-2 rounded bg-amber-800"></span>
        <span class="text-6xl leading-none">🐘</span>
        ${won ? html`<span class="absolute right-0 -bottom-1 text-4xl leading-none animate-bounce-in">💦</span>` : null}
      </div>
    </div>
  `
}
