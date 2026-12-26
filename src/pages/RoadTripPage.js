import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { html } from '../html.js'
import { useCountries } from '../context.js'
import { Spinner, ErrorBox } from '../components/Spinner.js'
import { TripMap } from '../components/TripMap.js'
import { buildGraph, distancesFrom, makeTrip, shortestPath } from '../utils/route.js'
import { markQuizCorrect } from '../utils/collection.js'

const LEVELS = [
  { id: 'easy', icon: '🚲', title: 'Dạo chơi', desc: 'Đích cách 2–3 nước', color: '#16A34A', min: 2, max: 3 },
  { id: 'medium', icon: '🚗', title: 'Đi xa', desc: 'Đích cách 4–5 nước', color: '#FCD116', min: 4, max: 5 },
  { id: 'hard', icon: '🚚', title: 'Xuyên lục địa', desc: 'Đích cách 6–9 nước', color: '#E8294A', min: 6, max: 9 },
  { id: 'vietnam', icon: '🏠', title: 'Từ Việt Nam', desc: 'Khởi hành từ nhà mình!', color: '#EA580C', min: 3, max: 8, from: 'VN' },
]

function LevelPicker({ onPick }) {
  return html`
    <div class="max-w-2xl mx-auto px-4 py-10 text-center">
      <${Link} to="/thu-thach" class="text-muted hover:text-ink text-sm mb-4 inline-block">← Trò chơi<//>
      <h1 class="font-display text-4xl font-extrabold mb-2">Đi đường bộ 🚗</h1>
      <p class="text-muted mb-8">
        Lái xe từ nước này sang nước kia, <b>chỉ đi qua các nước láng giềng</b>. Tìm đường ngắn nhất nhé!
      </p>
      <div class="grid grid-cols-2 gap-3 sm:gap-4">
        ${LEVELS.map(
          (l) => html`<button
            key=${l.id}
            onClick=${() => onPick(l)}
            class="rounded-card p-5 font-display font-bold text-ground hover:scale-105 transition-transform shadow-lg"
            style=${`background-color:${l.color}`}
          >
            <div class="text-4xl mb-1" aria-hidden="true">${l.icon}</div>
            <div class="text-lg">${l.title}</div>
            <div class="text-sm font-body font-medium opacity-80">${l.desc}</div>
          </button>`
        )}
      </div>
    </div>
  `
}

function Flag({ country, size }) {
  return html`<img src=${country.flagPng} alt="" class=${`object-contain shrink-0 ${size}`} />`
}

// Dãy các nước đã đi qua: cờ → cờ → cờ
function Trail({ codes, byCode }) {
  return html`<div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
    ${codes.map(
      (code, i) => html`<span key=${i} class="inline-flex items-center gap-2">
        ${i > 0 ? html`<span class="text-muted" aria-hidden="true">→</span>` : null}
        <span class="inline-flex items-center gap-1.5"><${Flag} country=${byCode[code]} size="w-6 h-4" />${byCode[code].nameVi}</span>
      </span>`
    )}
  </div>`
}

function Result({ path, trip, hints, byCode, graph, onNext, onLevels }) {
  const steps = path.length - 1
  const extra = steps - trip.best
  const stars = extra === 0 && hints === 0 ? 3 : extra <= 2 ? 2 : 1
  return html`
    <div class="bg-surface rounded-card p-6 border border-white/10 text-center animate-bounce-in">
      <div class="font-display text-2xl font-bold">Tới nơi rồi! 🎉</div>
      <div class="my-4 flex justify-center gap-2 text-4xl" role="img" aria-label=${`${stars} trên 3 sao`}>
        ${[0, 1, 2].map((i) => html`<span key=${i} class=${i < stars ? 'animate-star-pop' : 'opacity-20'}>⭐</span>`)}
      </div>
      <p>
        Em đi <b class="text-accent">${steps} bước</b>.
        ${extra === 0 ? ' Đây là đường ngắn nhất!' : ` Đường ngắn nhất chỉ ${trip.best} bước.`}
      </p>
      <div class="mt-4 bg-surface-2 rounded-xl p-3 text-left">
        <div class="text-xs text-muted mb-1">Hành trình của em</div>
        <${Trail} codes=${path} byCode=${byCode} />
        ${extra > 0
          ? html`<div class="text-xs text-muted mt-3 mb-1">Một đường ngắn nhất</div>
              <${Trail} codes=${shortestPath(graph, trip.start, trip.target)} byCode=${byCode} />`
          : null}
      </div>
      <div class="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        <button onClick=${onNext} class="bg-accent text-ground font-display font-bold px-6 py-3 rounded-full hover:scale-105 transition-transform">
          🚗 Chuyến tiếp theo
        </button>
        <${Link} to=${`/quoc-gia/${byCode[trip.target].lower}`} class="bg-surface-2 font-display font-bold px-6 py-3 rounded-full">
          Khám phá ${byCode[trip.target].nameVi}
        <//>
      </div>
      <button onClick=${onLevels} class="text-muted hover:text-ink text-sm mt-4">← Đổi chặng</button>
    </div>
  `
}

export function RoadTripPage() {
  const { countries, loading, error } = useCountries()
  const [level, setLevel] = useState(null)
  const [trip, setTrip] = useState(null) // { start, target, best }
  const [path, setPath] = useState([])
  const [hints, setHints] = useState(0)
  const [hint, setHint] = useState(null)

  const byCode = useMemo(() => Object.fromEntries(countries.map((c) => [c.code, c])), [countries])
  const graph = useMemo(() => buildGraph(countries), [countries])

  function start(l) {
    const t = makeTrip(graph, l)
    setLevel(l)
    setTrip(t)
    setPath([t.start])
    setHints(0)
    setHint(null)
  }

  function go(code) {
    setPath((p) => [...p, code])
    setHint(null)
    if (code === trip.target) markQuizCorrect(code)
  }

  function undo() {
    setPath((p) => p.slice(0, -1))
    setHint(null)
  }

  if (loading) return html`<${Spinner} />`
  if (error) return html`<${ErrorBox} message=${error} />`
  if (!trip) return html`<${LevelPicker} onPick=${start} />`

  const here = path[path.length - 1]
  const won = here === trip.target
  const options = won
    ? []
    : [...graph[here]].sort((a, b) => byCode[a].nameVi.localeCompare(byCode[b].nameVi, 'vi'))

  function showHint() {
    const dist = distancesFrom(graph, trip.target)
    setHint(options.find((c) => dist[c] === dist[here] - 1))
    setHints((n) => n + 1)
  }

  return html`
    <div class="max-w-3xl mx-auto px-4 py-6">
      <div class="flex items-center justify-between mb-3 text-sm">
        <button onClick=${() => setTrip(null)} class="text-muted hover:text-ink">← Đổi chặng</button>
        <span class="text-accent font-bold">Đã đi ${path.length - 1} bước</span>
      </div>

      <div class="bg-surface rounded-card border border-white/10 px-4 py-3 mb-4 flex items-center justify-center gap-3 font-display font-bold">
        <${Flag} country=${byCode[trip.start]} size="w-10 h-7" />
        <span>${byCode[trip.start].nameVi}</span>
        <span class="text-muted" aria-hidden="true">🚗 →</span>
        <${Flag} country=${byCode[trip.target]} size="w-10 h-7" />
        <span class="text-accent">${byCode[trip.target].nameVi}</span>
      </div>

      <${TripMap} byCode=${byCode} path=${path} target=${trip.target} options=${options} onPick=${go} />

      ${won
        ? html`<${Result}
            path=${path}
            trip=${trip}
            hints=${hints}
            byCode=${byCode}
            graph=${graph}
            onNext=${() => start(level)}
            onLevels=${() => setTrip(null)}
          />`
        : html`
            ${path.length > 1
              ? html`<div class="mb-4"><${Trail} codes=${path} byCode=${byCode} /></div>`
              : null}
            <h2 class="font-display text-lg font-bold mb-3">
              Em đang ở <span class="text-accent">${byCode[here].nameVi}</span>. Đi tiếp sang nước nào?
            </h2>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
              ${options.map(
                (code) => html`<button
                  key=${code}
                  onClick=${() => go(code)}
                  class=${`min-h-[56px] px-3 py-2 rounded-card border bg-surface font-semibold text-sm sm:text-base text-left flex items-center gap-2 sm:gap-3
                           hover:border-accent transition-colors ${
                             code === hint ? 'border-accent ring-2 ring-accent' : 'border-white/10'
                           } ${path.includes(code) ? 'opacity-50' : ''}`}
                >
                  <${Flag} country=${byCode[code]} size="w-8 h-6 sm:w-10 sm:h-7" />
                  <span class="min-w-0 break-words leading-tight">${byCode[code].nameVi}</span>
                </button>`
              )}
            </div>
            <div class="flex justify-center gap-3 mt-5">
              <button
                onClick=${undo}
                disabled=${path.length < 2}
                class="bg-surface-2 rounded-full px-5 py-3 font-semibold disabled:opacity-40"
              >↩️ Lùi lại</button>
              <button onClick=${showHint} disabled=${!!hint} class="bg-surface-2 rounded-full px-5 py-3 font-semibold disabled:opacity-40">
                💡 Gợi ý
              </button>
            </div>
          `}
    </div>
  `
}
