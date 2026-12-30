// 29 chữ cái tiếng Việt và âm đọc theo lối học vần ở lớp 1.
export const LETTER_SOUNDS = {
  a: 'a', ă: 'á', â: 'ớ', b: 'bờ', c: 'cờ', d: 'dờ', đ: 'đờ', e: 'e', ê: 'ê', g: 'gờ',
  h: 'hờ', i: 'i', k: 'ca', l: 'lờ', m: 'mờ', n: 'nờ', o: 'o', ô: 'ô', ơ: 'ơ', p: 'pờ',
  q: 'quy', r: 'rờ', s: 'sờ', t: 'tờ', u: 'u', ư: 'ư', v: 'vờ', x: 'xờ', y: 'y dài',
}
export const LETTERS = Object.keys(LETTER_SOUNDS)

// Các chữ nghe giống nhau (hoặc giống nhau ở một số vùng): không để chung trong một câu nghe.
const SOUND_ALIKE = [['c', 'k', 'q'], ['i', 'y'], ['s', 'x'], ['d', 'r'], ['a', 'ă'], ['ơ', 'â'], ['l', 'n']]
export const soundsAlike = (a, b) => SOUND_ALIKE.some((g) => g.includes(a) && g.includes(b))

// Các chữ nhìn dễ nhầm.
export const LOOK_ALIKE = [
  ['b', 'd', 'đ', 'p', 'q'],
  ['o', 'ô', 'ơ', 'c'],
  ['a', 'ă', 'â', 'o'],
  ['u', 'ư', 'n', 'm'],
  ['e', 'ê', 'c', 'o'],
]
export const looksAlike = (a, b) => LOOK_ALIKE.some((g) => g.includes(a) && g.includes(b))

// Từ có hình, chữ đầu đứng riêng: tránh ch, th, nh, ng... và tránh nguyên âm đầu mang dấu thanh (áo, ếch).
export const WORDS = [
  ['ong', '🐝'], ['ô tô', '🚗'], ['em bé', '👶'],
  ['bò', '🐄'], ['bóng', '⚽'], ['bướm', '🦋'],
  ['cá', '🐟'], ['cam', '🍊'], ['cua', '🦀'],
  ['dưa hấu', '🍉'], ['dê', '🐐'], ['dâu', '🍓'],
  ['đồng hồ', '⏰'], ['đèn', '💡'],
  ['gà', '🐔'], ['gấu', '🐻'],
  ['hoa', '🌸'], ['hổ', '🐯'],
  ['kem', '🍦'], ['kéo', '✂️'], ['kẹo', '🍬'],
  ['lá', '🍃'], ['lê', '🍐'],
  ['mèo', '🐱'], ['mưa', '🌧️'], ['mũ', '🧢'],
  ['nấm', '🍄'], ['nơ', '🎀'],
  ['pin', '🔋'],
  ['rùa', '🐢'], ['rắn', '🐍'], ['rồng', '🐉'],
  ['sao', '⭐'], ['sóc', '🐿️'], ['sư tử', '🦁'],
  ['táo', '🍎'], ['tôm', '🦐'], ['tai', '👂'],
  ['voi', '🐘'], ['vịt', '🦆'],
  ['xe đạp', '🚲'], ['xoài', '🥭'],
].map(([word, emoji]) => ({ word, emoji, letter: word[0] }))
