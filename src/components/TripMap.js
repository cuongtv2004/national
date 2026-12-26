import { useEffect, useMemo, useState } from 'react'
import { html } from '../html.js'
import { loadWorldFeatures, flatPath, flatProjection } from '../utils/worldmap.js'

const point = (c) => (c?.latlng ? flatProjection([c.latlng[1], c.latlng[0]]) : null)

// Khung nhìn vừa đủ ôm các điểm cần thấy, tỉ lệ 2:1.
function viewBoxFor(points) {
  const xs = points.map((p) => p[0])
  const ys = points.map((p) => p[1])
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const w = Math.min(784, Math.max(110, (x1 - x0) * 1.35, (y1 - y0) * 2 * 1.35))
  const h = w / 2
  const x = Math.max(0, Math.min(1000 - w, (x0 + x1) / 2 - w / 2))
  const y = Math.max(18, Math.min(410 - h, (y0 + y1) / 2 - h / 2))
  return { x, y, w, h }
}

// Bản đồ hành trình: vàng = đã đi, đỏ = đích, xanh = có thể đi tiếp (bấm được).
export function TripMap({ byCode, path, target, options, onPick }) {
  const [feats, setFeats] = useState(null)

  useEffect(() => {
    let alive = true
    loadWorldFeatures()
      .then((f) => alive && setFeats(f))
      .catch(() => {}) // không có bản đồ vẫn chơi được bằng nút
    return () => {
      alive = false
    }
  }, [])

  const shapes = useMemo(() => (feats || []).map((f) => ({ id: f.id, d: flatPath(f) })), [feats])
  const byCcn3 = useMemo(() => {
    const m = {}
    for (const c of Object.values(byCode)) if (c.ccn3) m[c.ccn3] = c
    return m
  }, [byCode])

  if (!feats) return null

  const here = path[path.length - 1]
  const pts = [...path, target].map((code) => point(byCode[code])).filter(Boolean)
  const vb = viewBoxFor(pts)
  const size = vb.w * 0.035

  const fillOf = (code) => {
    if (code === target) return '#E8294A'
    if (path.includes(code)) return '#FCD116'
    if (options.includes(code)) return '#3B82F6'
    return '#2a3b5e'
  }

  const label = (code, icon) => {
    const p = point(byCode[code])
    if (!p) return null
    return html`<text
      key=${icon}
      x=${p[0]}
      y=${p[1] - size * 0.7}
      textAnchor="middle"
      class="pointer-events-none"
      fill="#ffffff"
      stroke="#0a1830"
      strokeWidth=${size * 0.2}
      paintOrder="stroke"
      fontFamily="Baloo 2, sans-serif"
      fontWeight="800"
      fontSize=${size}
    >${icon} ${byCode[code].nameVi}</text>`
  }

  return html`
    <div class="rounded-card border border-white/10 bg-[#0a1830] overflow-hidden mb-4">
      <svg
        viewBox=${`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
        class="w-full h-auto block"
        role="img"
        aria-label=${`Bản đồ hành trình từ ${byCode[path[0]].nameVi} đến ${byCode[target].nameVi}`}
      >
        ${shapes.map((s) => {
          const code = byCcn3[s.id]?.code
          const can = options.includes(code)
          return html`<path
            key=${s.id}
            d=${s.d}
            fill=${fillOf(code)}
            stroke="#0a1830"
            strokeWidth=${vb.w * 0.0015}
            class=${can ? 'cursor-pointer hover:opacity-80' : ''}
            onClick=${can ? () => onPick(code) : null}
          ><title>${byCcn3[s.id]?.nameVi || ''}</title></path>`
        })}
        ${here !== target ? label(target, '🎯') : null}
        ${label(here, here === target ? '🎉' : '🚗')}
      </svg>
    </div>
  `
}
