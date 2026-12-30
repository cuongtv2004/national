// Sao của các trò học, lưu trong máy: { 'dem-hinh': { 1: 3, 2: 2 } } (trò -> màn -> số sao cao nhất).
const KEY = 'learn_stars'

function readAll() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || '{}')
    return d && typeof d === 'object' ? d : {}
  } catch {
    return {}
  }
}

export const getStars = (gameId) => readAll()[gameId] || {}

export const sumStars = (stars) => Object.values(stars).reduce((a, b) => a + b, 0)

export const totalStars = () => Object.values(readAll()).reduce((a, s) => a + sumStars(s), 0)

export function saveStars(gameId, level, stars) {
  try {
    const all = readAll()
    const game = { ...all[gameId] }
    game[level] = Math.max(game[level] || 0, stars)
    localStorage.setItem(KEY, JSON.stringify({ ...all, [gameId]: game }))
  } catch {}
}

// Chơi hết màn luôn có ít nhất 1 sao; tính theo số câu đúng ngay lần chọn đầu.
export function starsFor(firstTry, total) {
  if (firstTry >= total - 1) return 3
  return firstTry >= total / 2 ? 2 : 1
}
