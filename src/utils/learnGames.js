// Các trò cho bé sắp vào lớp 1: thông tin trò, các màn và cách ra câu hỏi.
// Mỗi câu hỏi: { key, type, prompt, say, hint, choices: [{ value, ... }], answer, ...dữ liệu để vẽ }
//   lang: 'en' nếu say là tiếng Anh
//   prompt: chữ trên màn hình · say: câu được đọc to · hint: gợi ý khi bé chọn sai
import { shuffle, sample } from './shuffle.js'
import { LETTERS, LETTER_SOUNDS, LOOK_ALIKE, WORDS, looksAlike, soundsAlike } from './letters.js'
import { ALL_WORDS, ANIMALS, TOPICS, countPhrase } from './english.js'

export const QUESTIONS_PER_LEVEL = 8

const THINGS = [
  { emoji: '🍎', name: 'quả táo' },
  { emoji: '🐟', name: 'con cá' },
  { emoji: '⭐', name: 'ngôi sao' },
  { emoji: '🚗', name: 'chiếc ô tô' },
  { emoji: '🎈', name: 'quả bóng bay' },
  { emoji: '🐥', name: 'chú gà con' },
  { emoji: '🌸', name: 'bông hoa' },
  { emoji: '🦋', name: 'con bướm' },
]

const PATTERN_SETS = [
  ['🔴', '🔵', '🟡', '🟢'],
  ['🍎', '🍌', '🍇', '🍊'],
  ['🐶', '🐱', '🐰', '🐸'],
  ['🚗', '🚲', '🚀', '⛵'],
  ['⭐', '🌙', '🌸', '🍀'],
]

const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1))
const pick = (arr) => arr[rand(0, arr.length - 1)]

// Đáp án + các số gần đó trong khoảng [min, max], xếp từ bé đến lớn.
function numberChoices(answer, min, max, count = 4) {
  const near = []
  for (let n = Math.max(min, answer - 3); n <= Math.min(max, answer + 3); n++) {
    if (n !== answer) near.push(n)
  }
  return [answer, ...sample(near, count - 1)].sort((a, b) => a - b).map((n) => ({ value: n, label: String(n) }))
}

// --- Đếm hình ---
function countQuestion(min, max, mixed = false) {
  const n = rand(min, max)
  const [thing, other] = sample(THINGS, 2)
  const items = Array(n).fill(thing.emoji)
  if (mixed) items.push(...Array(rand(2, 4)).fill(other.emoji))
  const prompt = `Có mấy ${thing.name}?`
  return {
    key: `n${n}`,
    type: 'count',
    prompt,
    say: prompt,
    hint: 'Cùng đếm theo số nhé!',
    items: shuffle(items),
    target: thing.emoji,
    choices: numberChoices(n, 1, Math.max(max, 5)),
    answer: n,
  }
}

function compareQuestion() {
  const more = Math.random() < 0.5
  const a = rand(1, 10)
  let b = rand(1, 9)
  if (b >= a) b += 1 // luôn khác a
  const [x, y] = sample(THINGS, 2)
  const prompt = more ? 'Bên nào nhiều hơn?' : 'Bên nào ít hơn?'
  return {
    key: `${more}${a}-${b}`,
    type: 'compare',
    prompt,
    say: prompt,
    hint: 'Đếm từng bên rồi so sánh nhé!',
    choices: [
      { value: 'left', emoji: x.emoji, name: x.name, count: a },
      { value: 'right', emoji: y.emoji, name: y.name, count: b },
    ],
    answer: a > b === more ? 'left' : 'right',
  }
}

// --- Kéo co: cộng, trừ ---
function mathQuestion(op, max, showItems) {
  let a, b
  if (op === '+') {
    a = rand(1, max - 1)
    b = rand(1, max - a)
  } else {
    a = rand(2, max)
    b = rand(1, a - 1)
  }
  const answer = op === '+' ? a + b : a - b
  return {
    key: `${a}${op}${b}`,
    type: 'math',
    prompt: `${a} ${op === '+' ? '+' : '−'} ${b} = ?`,
    say: `${a} ${op === '+' ? 'cộng' : 'trừ'} ${b} bằng mấy?`,
    hint: op === '+' ? 'Gộp hai nhóm lại rồi đếm nhé!' : 'Bỏ hình bị gạch, đếm số còn lại nhé!',
    a,
    b,
    op,
    showItems,
    emoji: pick(THINGS).emoji,
    choices: numberChoices(answer, 0, max),
    answer,
  }
}

// --- Tìm quy luật ---
function patternQuestion(templates) {
  const template = pick(templates)
  const set = shuffle(pick(PATTERN_SETS))
  const period = template.length
  const shown = rand(period * 2 - 1, period === 2 ? 5 : 7)
  const at = (i) => set[template[i % period]]
  const answer = at(shown)
  const used = [...new Set(template)].map((i) => set[i])
  const options = used.length >= 3 ? used : [...used, set[3]]
  return {
    key: `${template.join('')}${set.join('')}${shown}`,
    type: 'pattern',
    prompt: 'Hình nào tiếp theo?',
    say: 'Hình nào tiếp theo?',
    hint: 'Nhìn các nhóm hình lặp lại nhé!',
    cells: Array.from({ length: shown }, (_, i) => at(i)),
    period,
    choices: shuffle(options).map((e) => ({ value: e, label: e })),
    answer,
  }
}

function numberPatternQuestion() {
  const step = pick([1, 1, 2, -1])
  const start = step > 0 ? rand(1, step === 1 ? 6 : 3) : rand(5, 10)
  const cells = Array.from({ length: 4 }, (_, i) => start + i * step)
  const answer = start + 4 * step
  return {
    key: `${start}/${step}`,
    type: 'pattern',
    prompt: 'Số nào tiếp theo?',
    say: 'Số nào tiếp theo?',
    hint: step > 0 ? `Mỗi lần thêm ${step} nhé!` : 'Mỗi lần bớt 1 nhé!',
    cells: cells.map(String),
    choices: numberChoices(answer, 0, 12),
    answer,
  }
}

// --- Chữ cái ---
const letterChoices = (answer, others) =>
  shuffle([answer, ...sample(others, 3)]).map((l) => ({ value: l, label: l }))

function sameLetterQuestion(confusing) {
  const group = confusing ? pick(LOOK_ALIKE) : null
  const answer = pick(group || LETTERS)
  const others = (group || LETTERS).filter((l) => l !== answer && (group || !looksAlike(l, answer)))
  return {
    key: answer,
    type: 'letter',
    prompt: 'Tìm chữ giống chữ này',
    say: 'Tìm chữ giống chữ này nhé!',
    hint: 'Nhìn kỹ các nét và dấu của chữ nhé!',
    shown: answer,
    choices: letterChoices(answer, others),
    answer,
  }
}

function upperCaseQuestion() {
  const answer = pick(LETTERS)
  const others = LETTERS.filter((l) => l !== answer && !looksAlike(l, answer) && !soundsAlike(l, answer))
  return {
    key: answer,
    type: 'letter',
    prompt: 'Chữ thường nào đi với chữ hoa này?',
    say: 'Chữ thường nào đi với chữ hoa này?',
    hint: `Đây là chữ “${LETTER_SOUNDS[answer]}” nhé!`,
    shown: answer.toLocaleUpperCase('vi'),
    choices: letterChoices(answer, others),
    answer,
  }
}

function listenQuestion(letters) {
  const answer = pick(letters)
  return {
    key: answer,
    type: 'listen',
    prompt: 'Nghe rồi chọn chữ',
    say: LETTER_SOUNDS[answer],
    hint: 'Nghe lại rồi chọn chữ khác nhé!',
    choices: letterChoices(answer, letters.filter((l) => l !== answer && !soundsAlike(l, answer))),
    answer,
  }
}

function wordQuestion(letters) {
  const { word, emoji, letter } = pick(WORDS.filter((w) => letters.includes(w.letter)))
  return {
    key: word,
    type: 'word',
    prompt: 'Chữ nào đứng đầu?',
    say: `${word}. Chữ nào đứng đầu?`,
    hint: `“${word}” bắt đầu bằng âm “${LETTER_SOUNDS[letter]}”`,
    word,
    emoji,
    choices: letterChoices(letter, letters.filter((l) => l !== letter && !soundsAlike(l, letter))),
    answer: letter,
  }
}

// --- Tiếng Anh ---
function englishQuestion(words) {
  const word = pick(words)
  return {
    key: word.en,
    type: 'listen',
    lang: 'en',
    prompt: 'Nghe rồi chọn hình',
    say: word.en,
    hint: `“${word.en}” là ${word.vi}`,
    choices: shuffle([word, ...sample(words.filter((w) => w !== word), 3)]).map((w) => ({ value: w.en, word: w })),
    answer: word.en,
  }
}

// mode: 'number' chỉ khác số lượng · 'animal' chỉ khác con vật · 'both' khác cả hai
function countPhraseQuestion(mode) {
  const n = rand(1, 5)
  const [animal, other, third, fourth] = sample(ANIMALS, 4)
  const [m, k, l] = sample([1, 2, 3, 4, 5].filter((x) => x !== n), 3)
  const wrong = {
    number: [[m, animal], [k, animal], [l, animal]],
    animal: [[n, other], [n, third], [n, fourth]],
    both: [[m, animal], [n, other], [m, other]],
  }[mode]
  const toChoice = ([count, a]) => ({ value: countPhrase(count, a), emoji: a.emoji, name: a.vi, count })
  const answer = countPhrase(n, animal)
  return {
    key: answer,
    type: 'listen',
    lang: 'en',
    prompt: 'Nghe rồi chọn hình',
    say: answer,
    hint: `“${answer}” là ${n} ${animal.vi}`,
    choices: shuffle([[n, animal], ...wrong]).map(toChoice),
    answer,
  }
}

const WORD_LETTERS = [...new Set(WORDS.map((w) => w.letter))]

export const CORNERS = [
  { id: 'toan', icon: '🔢', title: 'Toán' },
  { id: 'chu-cai', icon: '🔤', title: 'Chữ cái' },
  { id: 'tieng-anh', icon: '💬', title: 'Tiếng Anh' },
  { id: 'tu-duy', icon: '🧩', title: 'Tư duy' },
]

export const LEARN_GAMES = [
  {
    id: 'dem-hinh',
    corner: 'toan',
    icon: '🍎',
    title: 'Đếm hình',
    desc: 'Đếm xem có mấy hình',
    color: '#F97316',
    levels: [
      { name: 'Đếm đến 5', icon: '🖐️', make: () => countQuestion(1, 5) },
      { name: 'Đếm đến 10', icon: '🔟', make: () => countQuestion(4, 10) },
      { name: 'Đếm đúng loại', icon: '🔎', make: () => countQuestion(2, 7, true) },
      { name: 'Nhiều hơn, ít hơn', icon: '⚖️', make: compareQuestion },
    ],
  },
  {
    id: 'keo-co',
    corner: 'toan',
    icon: '🐘',
    title: 'Kéo co với voi',
    desc: 'Cộng trừ đúng để kéo thắng voi',
    color: '#22A6B3',
    levels: [
      { name: 'Cộng đến 5', icon: '➕', make: () => mathQuestion('+', 5, true) },
      { name: 'Trừ trong 5', icon: '➖', make: () => mathQuestion('-', 5, true) },
      { name: 'Cộng đến 10', icon: '➕', make: () => mathQuestion('+', 10, false) },
      { name: 'Trừ trong 10', icon: '➖', make: () => mathQuestion('-', 10, false) },
      { name: 'Cộng trừ đến 10', icon: '👑', make: () => mathQuestion(pick(['+', '-']), 10, false) },
    ],
  },
  {
    id: 'tim-chu',
    corner: 'chu-cai',
    icon: '🔍',
    title: 'Tìm chữ giống nhau',
    desc: 'Nhìn chữ rồi tìm chữ y hệt',
    color: '#FACC15',
    levels: [
      { name: 'Chữ giống nhau', icon: 'a = a', make: () => sameLetterQuestion(false) },
      { name: 'Chữ dễ nhầm', icon: 'b d p q', make: () => sameLetterQuestion(true) },
      { name: 'Chữ hoa, chữ thường', icon: 'A = a', make: upperCaseQuestion },
    ],
  },
  {
    id: 'nghe-chu',
    corner: 'chu-cai',
    icon: '👂',
    title: 'Nghe và chọn chữ',
    desc: 'Nghe đọc rồi chọn đúng chữ',
    color: '#F472B6',
    levels: [
      { name: 'a, o, e và bạn bè', icon: 'a o e', make: () => listenQuestion(['a', 'o', 'ô', 'ơ', 'e', 'ê']) },
      { name: 'i, u và bạn bè', icon: 'i u ư', make: () => listenQuestion(['i', 'u', 'ư', 'ă', 'â', 'y']) },
      { name: 'b, m và bạn bè', icon: 'b m h', make: () => listenQuestion(['b', 'c', 'd', 'đ', 'h', 'l', 'm', 't']) },
      { name: 'g, v và bạn bè', icon: 'g v s', make: () => listenQuestion(['g', 'k', 'n', 'p', 'q', 'r', 's', 'v', 'x']) },
      { name: 'Cả 29 chữ', icon: '👑', make: () => listenQuestion(LETTERS) },
    ],
  },
  {
    id: 'chu-hinh',
    corner: 'chu-cai',
    icon: '🖼️',
    title: 'Chữ nào đứng đầu',
    desc: 'Nhìn hình, tìm chữ đầu tiên',
    color: '#34D399',
    levels: [
      { name: 'Bò, cá, mèo', icon: '🐄🐟🐱', make: () => wordQuestion(['o', 'ô', 'e', 'b', 'c', 'm', 'h']) },
      { name: 'Gà, lê, voi', icon: '🐔🍐🐘', make: () => wordQuestion(['d', 'đ', 'g', 'k', 'l', 'n', 't', 'v']) },
      { name: 'Tất cả', icon: '👑', make: () => wordQuestion(WORD_LETTERS) },
    ],
  },
  {
    id: 'tu-moi',
    corner: 'tieng-anh',
    icon: '🎨',
    title: 'Học từ mới',
    desc: 'Xem hình và nghe tiếng Anh',
    color: '#FB923C',
    // Màn có words là màn xem thẻ, không có câu hỏi.
    levels: TOPICS.map((t) => ({ name: t.name, icon: t.icon, words: t.words })),
  },
  {
    id: 'nghe-tu',
    corner: 'tieng-anh',
    icon: '🎧',
    title: 'Nghe và chọn hình',
    desc: 'Nghe tiếng Anh, tìm đúng hình',
    color: '#60A5FA',
    levels: [
      ...TOPICS.map((t) => ({ name: t.name, icon: t.icon, make: () => englishQuestion(t.words) })),
      { name: 'Tất cả', icon: '👑', make: () => englishQuestion(ALL_WORDS) },
    ],
  },
  {
    id: 'nghe-dem',
    corner: 'tieng-anh',
    icon: '🐥',
    title: 'Nghe và đếm',
    desc: 'Three cats là mấy con mèo?',
    color: '#A3E635',
    levels: [
      { name: 'Mấy con?', icon: '🖐️', make: () => countPhraseQuestion('number') },
      { name: 'Con gì?', icon: '🐵', make: () => countPhraseQuestion('animal') },
      { name: 'Mấy con gì?', icon: '👑', make: () => countPhraseQuestion('both') },
    ],
  },
  {
    id: 'quy-luat',
    corner: 'tu-duy',
    icon: '🚂',
    title: 'Tìm quy luật',
    desc: 'Toa tàu tiếp theo chở gì nhỉ?',
    color: '#A78BFA',
    levels: [
      { name: 'Hai hình', icon: '🔴🔵', make: () => patternQuestion([[0, 1]]) },
      { name: 'Hình đi đôi', icon: '🍎🍎🍌', make: () => patternQuestion([[0, 0, 1], [0, 1, 1]]) },
      { name: 'Ba hình', icon: '🐶🐱🐰', make: () => patternQuestion([[0, 1, 2]]) },
      { name: 'Dãy số', icon: '1️⃣2️⃣3️⃣', make: numberPatternQuestion },
    ],
  },
]

// Ra đủ câu cho một màn: ưu tiên câu chưa gặp, và không để hai câu liền nhau trùng nhau.
export function makeRound(level) {
  const round = []
  const seen = new Set()
  while (round.length < QUESTIONS_PER_LEVEL) {
    let q
    for (let i = 0; i < 40; i++) {
      q = level.make()
      if (!seen.has(q.key)) break
    }
    if (round.length && round[round.length - 1].key === q.key) continue
    seen.add(q.key)
    round.push(q)
  }
  return round
}
