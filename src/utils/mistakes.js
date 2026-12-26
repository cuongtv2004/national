// Ghi nhớ những câu bé trả lời sai để ôn lại (lưu trong localStorage).
// Dạng lưu: { flag: { VN: 2 }, capital: { FR: 1 } } — số lần còn phải trả lời đúng.
const KEY = 'quiz_mistakes'
export const TIMES_TO_CLEAR = 2

function readAll() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || '{}')
    return d && typeof d === 'object' ? d : {}
  } catch {
    return {}
  }
}

export function getMistakes(kind) {
  return new Set(Object.keys(readAll()[kind] || {}))
}

// Sai: đưa vào danh sách ôn. Đúng: giảm dần, đủ TIMES_TO_CLEAR lần thì xóa khỏi danh sách.
export function recordAnswer(kind, code, correct) {
  try {
    const all = readAll()
    const list = { ...all[kind] }
    if (!correct) list[code] = TIMES_TO_CLEAR
    else if (list[code] > 1) list[code] -= 1
    else if (code in list) delete list[code]
    else return
    localStorage.setItem(KEY, JSON.stringify({ ...all, [kind]: list }))
  } catch {}
}
