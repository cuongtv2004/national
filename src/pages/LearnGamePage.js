import { useState, useEffect, useRef } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { html } from '../html.js'
import { LEARN_GAMES, makeRound } from '../utils/learnGames.js'
import { getStars, saveStars, starsFor } from '../utils/learnProgress.js'
import { speakVi, useViVoice } from '../utils/speakVi.js'
import { hasRecording, loadLetterSounds, playLetter, stopSound, useLetterSounds } from '../utils/letterSounds.js'
import { LETTERS } from '../utils/letters.js'
import { CountScene, ItemGroup, MathScene, PatternScene, TugScene } from '../components/LearnScenes.js'
import { LetterScene, ListenScene, WordScene } from '../components/LetterScenes.js'

const SCENES = { count: CountScene, math: MathScene, pattern: PatternScene, letter: LetterScene, listen: ListenScene, word: WordScene }
const PRAISES = ['Đúng rồi!', 'Giỏi quá!', 'Hay lắm!', 'Tuyệt vời!']

function Stars({ n, size = 'text-xl' }) {
  return html`<span class=${`${size} leading-none whitespace-nowrap`} role="img" aria-label=${`${n} trên 3 sao`}>
    ${[0, 1, 2].map((i) => html`<span key=${i} class=${i < n ? '' : 'opacity-20 grayscale'}>⭐</span>`)}
  </span>`
}

function LevelPicker({ game }) {
  const voice = useViVoice()
  useLetterSounds()
  const recorded = LETTERS.filter(hasRecording).length
  const stars = getStars(game.id)
  const next = game.levels.findIndex((_, i) => !stars[i + 1]) // màn đầu tiên chưa chơi
  return html`
    <div class="max-w-3xl mx-auto px-4 py-6">
      <${Link} to="/" class="inline-block py-2 text-muted hover:text-ink">← Trang chủ<//>
      <div class="text-center mb-6">
        <div class="text-6xl" aria-hidden="true">${game.icon}</div>
        <h1 class="font-display text-4xl font-extrabold">${game.title}</h1>
        <p class="text-muted">${game.desc}</p>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
        ${game.levels.map(
          (l, i) => html`<${Link}
            key=${i}
            to=${`/hoc/${game.id}/${i + 1}`}
            class=${`rounded-card p-4 text-center bg-surface border-4 hover:scale-105 transition-transform ${i === next ? 'border-accent' : 'border-transparent'}`}
          >
            <div class="text-3xl h-10 whitespace-nowrap" aria-hidden="true">${l.icon}</div>
            <div class="font-display text-lg font-bold leading-tight my-2">${i + 1}. ${l.name}</div>
            <${Stars} n=${stars[i + 1] || 0} />
          <//>`
        )}
      </div>
      ${game.usesSound
        ? html`<p class="mt-8 bg-surface rounded-card p-4 text-sm text-muted text-center">
            👨‍👩‍👧 Bố mẹ đã thu âm ${recorded}/${LETTERS.length} chữ cái.
            ${voice === 'no' ? ' Máy này không có giọng đọc tiếng Việt nên chữ chưa thu sẽ không có tiếng.' : ' Chữ chưa thu sẽ dùng giọng máy.'}
            <${Link} to="/thu-am" class="inline-block py-2 px-2 text-accent font-semibold underline">🎙️ Thu âm chữ cái<//>
          </p>`
        : voice === 'no'
        ? html`<p class="mt-8 bg-surface rounded-card p-4 text-sm text-muted text-center">
            👨‍👩‍👧 Máy này chưa có giọng đọc tiếng Việt, bố mẹ đọc đề giúp bé nhé. Trên máy tính, mở bằng Microsoft Edge thường sẽ có giọng đọc.
          </p>`
        : null}
    </div>
  `
}

function Result({ game, level, stars, onReplay }) {
  const hasNext = level < game.levels.length
  useEffect(() => {
    speakVi(`Hoàn thành! Bé được ${stars} sao.`)
  }, [])
  const btn = 'font-display text-xl font-bold px-6 py-4 rounded-full hover:scale-105 transition-transform'
  return html`
    <div class="max-w-md mx-auto text-center bg-surface rounded-card p-8 border border-white/10 animate-bounce-in">
      <h1 class="font-display text-3xl font-extrabold">Hoàn thành! 🎉</h1>
      <div class="my-6"><${Stars} n=${stars} size="text-6xl" /></div>
      <div class="flex flex-col gap-3">
        ${hasNext ? html`<${Link} to=${`/hoc/${game.id}/${level + 1}`} class=${`${btn} bg-accent text-ground`}>Màn tiếp theo ➡️<//>` : null}
        <button onClick=${onReplay} class=${`${btn} ${hasNext ? 'bg-surface-2' : 'bg-accent text-ground'}`}>🔄 Chơi lại</button>
        <${Link} to=${`/hoc/${game.id}`} class=${`${btn} bg-surface-2`}>📋 Chọn màn<//>
      </div>
    </div>
  `
}

function Choice({ c, q, state, hinted, onClick }) {
  const look =
    state === 'right' ? 'bg-green-600 border-green-300' : state === 'wrong' ? 'bg-surface border-transparent opacity-40' : 'bg-surface-2 border-white/20 hover:border-accent'
  return html`<button
    onClick=${onClick}
    disabled=${state !== 'idle'}
    aria-label=${c.count ? `${c.count} ${c.name}` : undefined}
    class=${`rounded-card border-4 min-h-[88px] p-2 font-display text-5xl font-extrabold transition-colors flex items-center justify-center ${look} ${state === 'wrong' ? 'animate-wiggle' : ''}`}
  >${q.type === 'compare'
    ? html`<${ItemGroup} emoji=${c.emoji} count=${c.count} numbered=${hinted} size="text-xl sm:text-4xl" />`
    : LETTERS.includes(c.label)
    ? html`<span class="font-letter leading-tight">${c.label}</span>`
    : c.label}</button>`
}

function Play({ game, level, onReplay }) {
  const [round] = useState(() => makeRound(game.levels[level - 1]))
  const [idx, setIdx] = useState(0)
  const [wrong, setWrong] = useState([]) // các đáp án sai đã chọn ở câu này
  const [solved, setSolved] = useState(false)
  const [firstTry, setFirstTry] = useState(0)
  const [praise, setPraise] = useState('')
  const timer = useRef(null)
  const voice = useViVoice()

  const finished = idx >= round.length
  const q = round[Math.min(idx, round.length - 1)]
  const hinted = wrong.length > 0
  useLetterSounds()
  const canHear = voice !== 'no' || (q.sound && hasRecording(q.sound))

  const ask = () => (q.sound ? playLetter(q.sound) : speakVi(q.say))

  useEffect(() => {
    if (finished) return
    let alive = true
    if (q.sound) loadLetterSounds().then(() => alive && ask())
    else ask()
    return () => {
      alive = false
    }
  }, [idx])

  useEffect(
    () => () => {
      clearTimeout(timer.current)
      stopSound()
    },
    []
  )

  function choose(value) {
    if (solved || wrong.includes(value)) return
    if (value !== q.answer) {
      setWrong([...wrong, value])
      if (q.hintSound && hasRecording(q.hintSound)) playLetter(q.hintSound)
      else if (q.sound) ask()
      else speakVi(`Chưa đúng. ${q.hint}`)
      return
    }
    const correct = firstTry + (hinted ? 0 : 1)
    const text = PRAISES[Math.floor(Math.random() * PRAISES.length)]
    setSolved(true)
    setFirstTry(correct)
    setPraise(text)
    stopSound()
    speakVi(text)
    timer.current = setTimeout(() => {
      if (idx + 1 >= round.length) saveStars(game.id, level, starsFor(correct, round.length))
      setIdx(idx + 1)
      setWrong([])
      setSolved(false)
    }, 1500)
  }

  if (finished) {
    return html`<div class="px-4 py-8">
      ${game.id === 'keo-co' ? html`<div class="max-w-md mx-auto"><${TugScene} done=${1} total=${1} /></div>` : null}
      <${Result} game=${game} level=${level} stars=${starsFor(firstTry, round.length)} onReplay=${onReplay} />
    </div>`
  }

  const Scene = SCENES[q.type]
  const cols = q.type === 'compare' ? 'grid-cols-2' : q.choices.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'
  const done = idx + (solved ? 1 : 0)

  return html`
    <div class="max-w-2xl mx-auto px-4 py-4">
      <div class="flex items-center gap-3 mb-4">
        <${Link} to=${`/hoc/${game.id}`} aria-label="Thoát, chọn màn khác" class="w-11 h-11 shrink-0 rounded-full bg-surface-2 flex items-center justify-center text-xl">✕<//>
        <div class="flex-1 h-4 rounded-full bg-surface-2 overflow-hidden" role="progressbar" aria-label="Số câu đã xong" aria-valuemin="0" aria-valuemax=${round.length} aria-valuenow=${done}>
          <div class="h-full bg-accent rounded-full transition-all duration-500" style=${`width:${(done / round.length) * 100}%`}></div>
        </div>
        <span class="text-muted font-bold text-sm">${idx + 1}/${round.length}</span>
      </div>

      ${game.id === 'keo-co' ? html`<${TugScene} done=${done} total=${round.length} />` : null}

      <div class="flex items-center justify-center gap-3 mb-4">
        <h1 class=${q.type === 'math' ? 'sr-only' : 'font-display text-3xl font-extrabold text-center'}>${q.type === 'math' ? q.say : q.prompt}</h1>
        ${canHear && !q.sound
          ? html`<button onClick=${ask} aria-label="Đọc lại đề" class="w-12 h-12 shrink-0 rounded-full bg-accent text-2xl">🔊</button>`
          : null}
      </div>

      ${Scene ? html`<${Scene} key=${idx} q=${q} hinted=${hinted} solved=${solved} canHear=${canHear} />` : null}

      <p class="min-h-[2.5rem] my-3 text-center font-display text-xl font-bold" aria-live="polite">
        ${solved ? html`<span class="text-green-300">${praise} 🎉</span>` : hinted ? html`<span class="text-accent">💡 ${q.hint}</span>` : null}
      </p>

      <div class=${`grid ${cols} gap-3`}>
        ${q.choices.map(
          (c) => html`<${Choice}
            key=${`${idx}-${c.value}`}
            c=${c}
            q=${q}
            hinted=${hinted}
            state=${solved && c.value === q.answer ? 'right' : wrong.includes(c.value) ? 'wrong' : solved ? 'done' : 'idle'}
            onClick=${() => choose(c.value)}
          />`
        )}
      </div>
    </div>
  `
}

export function LearnGamePage() {
  const { gameId, level } = useParams()
  const [replay, setReplay] = useState(0)
  const game = LEARN_GAMES.find((g) => g.id === gameId)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [gameId, level])

  if (!game) return html`<${Navigate} to="/" replace />`
  if (!level) return html`<${LevelPicker} game=${game} />`
  if (!game.levels[level - 1]) return html`<${Navigate} to=${`/hoc/${game.id}`} replace />`
  return html`<${Play} key=${`${game.id}/${level}/${replay}`} game=${game} level=${Number(level)} onReplay=${() => setReplay((r) => r + 1)} />`
}
