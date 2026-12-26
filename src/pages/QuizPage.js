import { useMemo, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { html } from '../html.js'
import { useCountries } from '../context.js'
import { Spinner, ErrorBox } from '../components/Spinner.js'
import { ScoreBoard } from '../components/ScoreBoard.js'
import { shuffle, sample } from '../utils/shuffle.js'
import { speak, canSpeak } from '../utils/speak.js'
import { saveResult, loadProgress } from '../utils/score.js'
import { markQuizCorrect } from '../utils/collection.js'
import { isCapitalQuizable } from '../utils/capitalQuiz.js'
import { getMistakes, recordAnswer, TIMES_TO_CLEAR } from '../utils/mistakes.js'

const TOTAL = 10

// Hai trò dùng chung khung câu hỏi: đoán cờ ('flag') và đoán thủ đô ('capital').
const KINDS = {
  flag: { title: 'Thử thách đoán cờ 🎮', unit: 'lá cờ', usable: (c) => c.hasVi },
  capital: { title: 'Đoán thủ đô 🏛️', unit: 'thủ đô', usable: isCapitalQuizable },
}

const CAPITAL_MODES = [
  { id: 'country-capital', icon: '🏛️', title: 'Tìm thủ đô', desc: 'Xem nước → chọn thủ đô' },
  { id: 'capital-country', icon: '🌍', title: 'Tìm đất nước', desc: 'Xem thủ đô → chọn nước' },
]

const MODES = [
  { id: 'flag-vi', icon: '🚩', title: 'Đoán tên nước', desc: 'Xem cờ → chọn tên tiếng Việt' },
  { id: 'name-flag', icon: '🔤', title: 'Đoán lá cờ', desc: 'Xem tên → chọn đúng cờ' },
  { id: 'flag-en', icon: '🇬🇧', title: 'Học tiếng Anh', desc: 'Xem cờ → chọn tên tiếng Anh' },
]

const REVIEW = 'review' // "khu vực" đặc biệt: chỉ hỏi những câu bé từng trả lời sai

// Những nước cần ôn trong một trò.
function reviewPool(countries, kind) {
  const codes = getMistakes(kind)
  return poolFor(countries, 'all', kind).filter((c) => codes.has(c.code))
}

// Lọc pool theo châu lục đã chọn ('all' = cả thế giới).
function poolFor(countries, continentKey, kind) {
  // Chỉ dùng nước có tên tiếng Việt thật (loại lãnh thổ phụ thuộc & Nam Cực) cho quiz chất lượng.
  let pool = countries.filter(KINDS[kind].usable)
  if (continentKey && continentKey !== 'all') pool = pool.filter((c) => c.continent === continentKey)
  return pool
}

// Tạo câu hỏi: mỗi câu 1 đáp án đúng + 3 đáp án nhiễu (cùng châu lục đang chơi).
function buildQuestions(countries, continentKey, kind) {
  const review = continentKey === REVIEW
  const pool = review ? reviewPool(countries, kind) : poolFor(countries, continentKey, kind)
  const total = Math.min(TOTAL, pool.length)
  const answers = sample(pool, total)
  return answers.map((ans) => {
    // Khi ôn lại, đáp án nhiễu lấy cùng châu lục với đáp án đúng.
    const from = review ? poolFor(countries, ans.continent, kind) : pool
    let distract = from.filter((c) => c.code !== ans.code)
    if (distract.length < 3) distract = poolFor(countries, 'all', kind).filter((c) => c.code !== ans.code)
    return { answer: ans, options: shuffle([ans, ...sample(distract, 3)]) }
  })
}

function ContinentPicker({ kind, continents, counts, total, reviewCount, onPick }) {
  const usable = continents.filter((c) => (counts[c.key] || 0) >= 4)
  return html`
    <div class="max-w-2xl mx-auto px-4 py-10 text-center">
      <h1 class="font-display text-4xl font-extrabold mb-2">${KINDS[kind].title}</h1>
      <p class="text-muted mb-8">Chọn khu vực để luyện tập nhé! Bé mới học nên chọn <b>một châu lục</b> cho dễ nhớ.</p>
      ${reviewCount > 0
        ? html`<button
            onClick=${() => onPick(REVIEW)}
            class="w-full mb-4 rounded-card p-5 bg-surface border-2 border-accent hover:scale-[1.02] transition-transform"
          >
            <div class="font-display font-bold text-xl">🔁 Ôn câu hay sai <span class="text-accent">(${reviewCount})</span></div>
            <div class="text-sm text-muted mt-1">Trả lời đúng ${TIMES_TO_CLEAR} lần là em đã thuộc!</div>
          </button>`
        : null}
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        <button
          onClick=${() => onPick('all')}
          class="rounded-card p-5 font-display font-bold text-ground hover:scale-105 transition-transform shadow-lg"
          style="background-color:#FCD116"
        >
          <div class="text-3xl mb-1" aria-hidden="true">🌍</div>
          <div>Cả thế giới</div>
          <div class="text-sm font-body font-medium opacity-80">${total} ${KINDS[kind].unit}</div>
        </button>
        ${usable.map(
          (c) => html`
            <button
              key=${c.key}
              onClick=${() => onPick(c.key)}
              class="rounded-card p-5 font-display font-bold text-ground hover:scale-105 transition-transform shadow-lg"
              style=${`background-color:${c.color}`}
            >
              <div class="text-3xl mb-1" aria-hidden="true">${c.emoji}</div>
              <div>${c.nameVi}</div>
              <div class="text-sm font-body font-medium opacity-80">${counts[c.key]} ${KINDS[kind].unit}</div>
            </button>
          `
        )}
      </div>
    </div>
  `
}

function ModePicker({ modes, regionLabel, onPick, onBack }) {
  const progress = loadProgress()
  return html`
    <div class="max-w-2xl mx-auto px-4 py-10 text-center">
      <button onClick=${onBack} class="text-muted hover:text-ink text-sm mb-4 inline-flex items-center gap-1">
        ← Đổi khu vực
      </button>
      <h1 class="font-display text-3xl sm:text-4xl font-extrabold mb-1">Khu vực: <span class="text-accent">${regionLabel}</span></h1>
      <p class="text-muted mb-8">Chọn một kiểu chơi nhé!</p>
      <div class=${`grid gap-4 ${modes.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
        ${modes.map(
          (m) => html`
            <button
              key=${m.id}
              onClick=${() => onPick(m.id)}
              class="bg-surface rounded-card p-6 border border-white/10 hover:border-accent hover:-translate-y-1 transition-all text-center"
            >
              <div class="text-4xl mb-2" aria-hidden="true">${m.icon}</div>
              <div class="font-display font-bold text-lg">${m.title}</div>
              <div class="text-sm text-muted mt-1">${m.desc}</div>
            </button>
          `
        )}
      </div>
      ${progress.totalPlayed > 0
        ? html`<p class="text-muted text-sm mt-8">
            Bạn đã chơi ${progress.totalPlayed} lượt · Điểm cao nhất: <span class="text-accent font-bold">${progress.bestScore}/10</span>
          </p>`
        : null}
    </div>
  `
}

function OptionButton({ children, state, onClick, disabled }) {
  const cls = {
    idle: 'bg-surface hover:border-accent border-white/10',
    correct: 'bg-green-500 text-ground border-green-400',
    wrong: 'bg-accent-2 text-white border-red-400',
    dim: 'bg-surface border-white/5 opacity-50',
  }[state]
  return html`
    <button
      onClick=${onClick}
      disabled=${disabled}
      class=${`w-full min-h-[56px] px-4 py-3 rounded-card border font-semibold text-lg transition-all ${cls}`}
    >${children}</button>
  `
}

function FlagThumb({ country }) {
  return html`<div class="flag-img w-full rounded-flag overflow-hidden border border-white/10">
    <img src=${country.flagPng} alt="lá cờ lựa chọn" class="w-full h-full object-contain" loading="lazy" />
  </div>`
}

export function QuizPage({ kind = 'flag' }) {
  const { countries, continents, loading, error } = useCountries()
  const navigate = useNavigate()

  const [continent, setContinent] = useState(null) // null | 'all' | <region key>
  const [mode, setMode] = useState(null)
  const [questions, setQuestions] = useState([])
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [finished, setFinished] = useState(false)
  const [wrongs, setWrongs] = useState([]) // các nước trả lời sai trong lượt này
  const [finalProgress, setFinalProgress] = useState(null)

  // Đếm số nước dùng được trong trò này theo châu lục.
  const counts = useMemo(() => {
    const m = {}
    for (const c of countries) if (KINDS[kind].usable(c)) m[c.continent] = (m[c.continent] || 0) + 1
    return m
  }, [countries, kind])

  const regionLabel =
    continent === 'all'
      ? 'Cả thế giới'
      : continent === REVIEW
      ? 'Ôn câu hay sai'
      : continents.find((c) => c.key === continent)?.nameVi || continent

  const start = useCallback(
    (m) => {
      setMode(m)
      setQuestions(buildQuestions(countries, continent, kind))
      setIdx(0)
      setPicked(null)
      setScore(0)
      setStreak(0)
      setBestStreak(0)
      setFinished(false)
      setWrongs([])
    },
    [countries, continent, kind]
  )

  function resetAll() {
    setContinent(null)
    setMode(null)
    setFinished(false)
  }

  const total = questions.length || TOTAL
  const current = questions[idx]

  function choose(opt) {
    if (picked) return
    setPicked(opt)
    const correct = opt.code === current.answer.code
    if (correct) markQuizCorrect(current.answer.code)
    else setWrongs((l) => [...l, current.answer])
    recordAnswer(kind, current.answer.code, correct)
    const newScore = correct ? score + 1 : score
    const newStreak = correct ? streak + 1 : 0
    const newBest = Math.max(bestStreak, newStreak)
    setScore(newScore)
    setStreak(newStreak)
    setBestStreak(newBest)
    if (correct && mode === 'flag-en') setTimeout(() => speak(current.answer.nameEn), 250)

    setTimeout(() => {
      if (idx + 1 >= questions.length) {
        const prog = saveResult({ score: newScore, total, bestStreak: newBest })
        setFinalProgress(prog)
        setFinished(true)
      } else {
        setIdx((i) => i + 1)
        setPicked(null)
      }
    }, kind === 'capital' ? 2000 : 950) // thủ đô: chờ lâu hơn để bé kịp đọc đáp án
  }

  if (loading) return html`<${Spinner} />`
  if (error) return html`<${ErrorBox} message=${error} />`
  if (!continent)
    return html`<${ContinentPicker}
      kind=${kind}
      continents=${continents}
      counts=${counts}
      total=${Object.values(counts).reduce((a, b) => a + b, 0)}
      reviewCount=${reviewPool(countries, kind).length}
      onPick=${(key) => setContinent(key)}
    />`
  if (!mode) return html`<${ModePicker} modes=${kind === 'capital' ? CAPITAL_MODES : MODES} regionLabel=${regionLabel} onPick=${start} onBack=${resetAll} />`
  if (finished) {
    const left = reviewPool(countries, kind).length
    const review = continent === REVIEW
    return html`<div class="px-4 py-10">
      <${ScoreBoard}
        score=${score}
        total=${total}
        progress=${finalProgress || loadProgress()}
        onReplay=${() => (review && !left ? resetAll() : start(mode))}
        onExplore=${() => navigate('/kham-pha')}
      />
      ${wrongs.length
        ? html`<div class="max-w-md mx-auto mt-6 bg-surface rounded-card p-5 border border-white/10">
            <h2 class="font-display text-lg font-bold mb-3">📝 Cùng ghi nhớ nhé</h2>
            <ul class="space-y-2">
              ${wrongs.map(
                (c) => html`<li key=${c.code} class="flex items-center gap-3">
                  <img src=${c.flagPng} alt="" class="w-12 h-8 object-contain shrink-0" />
                  <span class="min-w-0">
                    <span class="font-semibold">${c.nameVi}</span>
                    ${kind === 'capital' ? html`<span class="text-muted"> — ${c.capital}</span>` : null}
                  </span>
                </li>`
              )}
            </ul>
          </div>`
        : null}
      ${review && !left
        ? html`<p class="text-center mt-6 font-display text-lg font-bold text-accent">🌟 Em đã thuộc hết các câu cần ôn!</p>`
        : null}
      <div class="text-center mt-4">
        <button onClick=${resetAll} class="text-muted hover:text-ink text-sm">
          ← ${left && !review ? `Chọn khu vực khác hoặc ôn ${left} câu hay sai` : 'Chọn khu vực / kiểu chơi khác'}
        </button>
      </div>
    </div>`
  }

  if (!current) return html`<${Spinner} />`

  const isFlagQuestion = mode !== 'name-flag'
  const showsFlag = isFlagQuestion && mode !== 'capital-country'
  const question = {
    'flag-vi': 'Đây là cờ của nước nào?',
    'flag-en': 'Đây là cờ của nước nào? (tiếng Anh)',
    'country-capital': `Thủ đô của ${current.answer.nameVi} là gì?`,
    'capital-country': `${current.answer.capital} là thủ đô của nước nào?`,
  }[mode]
  const optionLabel = (opt) =>
    mode === 'flag-en' ? opt.nameEn : mode === 'country-capital' ? opt.capital : opt.nameVi
  const optState = (opt) => {
    if (!picked) return 'idle'
    if (opt.code === current.answer.code) return 'correct'
    if (opt.code === picked.code) return 'wrong'
    return 'dim'
  }

  return html`
    <div class="max-w-2xl mx-auto px-4 py-8">
      <div class="flex items-center justify-between mb-2 text-sm">
        <span class="text-muted">Câu ${idx + 1} / ${total} · <span class="text-ink/70">${regionLabel}</span></span>
        <span class="text-accent font-bold">⭐ ${score} điểm${streak >= 2 ? ` · 🔥 ${streak}` : ''}</span>
      </div>
      <div class="h-2 bg-surface rounded-full overflow-hidden mb-6">
        <div class="h-full bg-accent transition-all" style=${`width:${(idx / total) * 100}%`}></div>
      </div>

      <div class="bg-surface rounded-card p-6 border border-white/10 mb-6 text-center">
        ${isFlagQuestion
          ? html`
              ${showsFlag
                ? html`<div class="w-56 h-36 mx-auto rounded-flag overflow-hidden border border-white/10 flag-img mb-4">
                    <img
                      src=${current.answer.flagPng2x}
                      alt=${kind === 'capital' ? 'Cờ của ' + current.answer.nameVi : 'Lá cờ cần đoán'}
                      class="w-full h-full object-contain"
                    />
                  </div>`
                : html`<div class="text-5xl mb-3" aria-hidden="true">🏛️</div>`}
              <p class="font-display text-xl font-bold break-words">${question}</p>
            `
          : html`
              <p class="text-muted text-sm">Đâu là lá cờ của</p>
              <p class="font-display text-3xl font-extrabold mb-2">${current.answer.nameVi}?</p>
            `}
      </div>

      ${isFlagQuestion
        ? html`<div class="grid sm:grid-cols-2 gap-3">
            ${current.options.map(
              (opt) => html`<${OptionButton}
                key=${opt.code}
                state=${optState(opt)}
                disabled=${!!picked}
                onClick=${() => choose(opt)}
              >${mode === 'capital-country'
                ? html`<span class="flex items-center gap-3 text-left">
                    <img src=${opt.flagPng} alt="" class="w-12 h-8 object-contain shrink-0" />
                    <span>${opt.nameVi}</span>
                  </span>`
                : optionLabel(opt)}<//>`
            )}
          </div>`
        : html`<div class="grid grid-cols-2 gap-3">
            ${current.options.map(
              (opt) => html`<button
                key=${opt.code}
                disabled=${!!picked}
                onClick=${() => choose(opt)}
                class=${`rounded-card border p-2 transition-all ${
                  picked
                    ? opt.code === current.answer.code
                      ? 'border-green-400 ring-2 ring-green-400'
                      : opt.code === picked.code
                      ? 'border-red-400 opacity-70'
                      : 'opacity-40 border-white/5'
                    : 'border-white/10 hover:border-accent hover:-translate-y-1'
                }`}
              >
                <${FlagThumb} country=${opt} />
              </button>`
            )}
          </div>`}

      ${picked && kind === 'capital'
        ? html`<p class="text-center mt-4 font-semibold" role="status">
            ${picked.code === current.answer.code ? 'Chính xác! 🎉 ' : ''}Thủ đô của ${current.answer.nameVi} là${' '}
            <span class="text-accent">${current.answer.capital}</span>.
          </p>`
        : null}

      ${picked && canSpeak && mode === 'flag-en'
        ? html`<div class="text-center mt-4">
            <button onClick=${() => speak(current.answer.nameEn)} class="text-muted hover:text-ink text-sm">
              🔊 Nghe lại: <span class="font-semibold">${current.answer.nameEn}</span>
            </button>
          </div>`
        : null}
    </div>
  `
}
