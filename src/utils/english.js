// Từ tiếng Anh đầu tiên cho bé, chia theo chủ đề. Mỗi từ có emoji, màu (color) hoặc chữ số (digit) để vẽ.
export const TOPICS = [
  {
    id: 'colors',
    name: 'Màu sắc',
    icon: '🎨',
    words: [
      { en: 'red', vi: 'màu đỏ', color: '#E11D2E' },
      { en: 'blue', vi: 'màu xanh dương', color: '#2563EB' },
      { en: 'green', vi: 'màu xanh lá', color: '#16A34A' },
      { en: 'yellow', vi: 'màu vàng', color: '#FACC15' },
      { en: 'orange', vi: 'màu cam', color: '#F97316' },
      { en: 'purple', vi: 'màu tím', color: '#7E22CE' },
      { en: 'pink', vi: 'màu hồng', color: '#F9A8D4' },
      { en: 'brown', vi: 'màu nâu', color: '#7C4A21' },
      { en: 'black', vi: 'màu đen', color: '#000000' },
      { en: 'white', vi: 'màu trắng', color: '#FFFFFF' },
    ],
  },
  {
    id: 'animals',
    name: 'Con vật',
    icon: '🐶',
    words: [
      { en: 'cat', vi: 'con mèo', emoji: '🐱' },
      { en: 'dog', vi: 'con chó', emoji: '🐶' },
      { en: 'fish', vi: 'con cá', emoji: '🐟' },
      { en: 'bird', vi: 'con chim', emoji: '🐦' },
      { en: 'duck', vi: 'con vịt', emoji: '🦆' },
      { en: 'pig', vi: 'con lợn (heo)', emoji: '🐷' },
      { en: 'cow', vi: 'con bò', emoji: '🐮' },
      { en: 'rabbit', vi: 'con thỏ', emoji: '🐰' },
      { en: 'monkey', vi: 'con khỉ', emoji: '🐵' },
      { en: 'elephant', vi: 'con voi', emoji: '🐘' },
    ],
  },
  {
    id: 'numbers',
    name: 'Số đếm',
    icon: '🔢',
    words: [
      ['one', 'một'], ['two', 'hai'], ['three', 'ba'], ['four', 'bốn'], ['five', 'năm'],
      ['six', 'sáu'], ['seven', 'bảy'], ['eight', 'tám'], ['nine', 'chín'], ['ten', 'mười'],
    ].map(([en, vi], i) => ({ en, vi: `số ${vi}`, digit: String(i + 1) })),
  },
  {
    id: 'food',
    name: 'Đồ ăn',
    icon: '🍎',
    words: [
      { en: 'apple', vi: 'quả táo', emoji: '🍎' },
      { en: 'banana', vi: 'quả chuối', emoji: '🍌' },
      { en: 'grapes', vi: 'chùm nho', emoji: '🍇' },
      { en: 'strawberry', vi: 'quả dâu tây', emoji: '🍓' },
      { en: 'watermelon', vi: 'quả dưa hấu', emoji: '🍉' },
      { en: 'bread', vi: 'bánh mì', emoji: '🍞' },
      { en: 'cake', vi: 'bánh kem', emoji: '🎂' },
      { en: 'egg', vi: 'quả trứng', emoji: '🥚' },
      { en: 'milk', vi: 'sữa', emoji: '🥛' },
      { en: 'ice cream', vi: 'kem', emoji: '🍦' },
    ],
  },
  {
    id: 'things',
    name: 'Quanh bé',
    icon: '🏠',
    words: [
      { en: 'car', vi: 'ô tô', emoji: '🚗' },
      { en: 'bus', vi: 'xe buýt', emoji: '🚌' },
      { en: 'train', vi: 'tàu hỏa', emoji: '🚂' },
      { en: 'bike', vi: 'xe đạp', emoji: '🚲' },
      { en: 'ball', vi: 'quả bóng', emoji: '⚽' },
      { en: 'book', vi: 'quyển sách', emoji: '📖' },
      { en: 'house', vi: 'ngôi nhà', emoji: '🏠' },
      { en: 'tree', vi: 'cái cây', emoji: '🌳' },
      { en: 'sun', vi: 'mặt trời', emoji: '☀️' },
      { en: 'star', vi: 'ngôi sao', emoji: '⭐' },
    ],
  },
]

const words = (id) => TOPICS.find((t) => t.id === id).words
export const ALL_WORDS = TOPICS.flatMap((t) => t.words)
export const ANIMALS = words('animals')
export const NUMBERS = words('numbers')

// "one cat", "three cats", "two fish"
export function countPhrase(n, animal) {
  const plural = n === 1 || animal.en === 'fish' ? animal.en : `${animal.en}s`
  return `${NUMBERS[n - 1].en} ${plural}`
}
