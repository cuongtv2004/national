// Chọn nước phù hợp cho trò Đoán thủ đô.
import { stripDiacritics } from './normalize.js'

// Thủ đô còn tranh chấp quốc tế: không ép bé chọn một đáp án "đúng".
const SKIP = new Set(['IL'])

export function isCapitalQuizable(c) {
  if (!c.hasVi || !c.unMember || SKIP.has(c.code)) return false
  if (!c.capital || c.capital === 'Chưa rõ' || c.capital.includes('(')) return false
  // Bỏ nước mà tên đã lộ đáp án (Singapore, Mexico, Tunisia - Tunis...).
  const name = stripDiacritics(c.nameVi)
  const cap = stripDiacritics(c.capital)
  return !name.includes(cap) && !cap.includes(name)
}
