import { Link } from 'react-router-dom'
import { html } from '../html.js'
import { CORNERS, LEARN_GAMES } from '../utils/learnGames.js'
import { getStars, sumStars, totalStars } from '../utils/learnProgress.js'

const WORLD = [
  { to: '/the-gioi', icon: '🌍', title: 'Các nước', desc: 'Lá cờ bí ẩn và năm châu', color: '#4ADE80' },
  { to: '/ban-do', icon: '🗺️', title: 'Bản đồ', desc: 'Xoay quả địa cầu', color: '#38BDF8' },
  { to: '/thu-thach', icon: '🚩', title: 'Trò chơi cờ', desc: 'Đoán cờ, lật thẻ, lái xe', color: '#FB7185' },
]

function Tile({ to, icon, title, desc, color, stars, maxStars }) {
  return html`<${Link}
    to=${to}
    class="flex sm:flex-col items-center gap-4 sm:gap-1 rounded-card p-5 sm:p-6 sm:text-center text-ground hover:scale-105 transition-transform shadow-lg"
    style=${`background-color:${color}`}
  >
    <span class="text-6xl leading-tight" aria-hidden="true">${icon}</span>
    <span>
      <span class="block font-display text-2xl font-extrabold leading-tight">${title}</span>
      <span class="block font-medium mt-1">${desc}</span>
      ${maxStars ? html`<span class="inline-block mt-2 bg-ground text-ink text-sm font-semibold rounded-full px-3 py-1">⭐ ${stars}/${maxStars}</span>` : null}
    </span>
  <//>`
}

function Corner({ icon, title, children }) {
  return html`<section class="mt-8">
    <h2 class="font-display text-2xl font-extrabold mb-3">${icon} ${title}</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${children}</div>
  </section>`
}

export function HomePage() {
  const total = totalStars()
  return html`
    <div class="max-w-5xl mx-auto px-4 pt-10 pb-4">
      <div class="text-center">
        <h1 class="font-display text-4xl sm:text-5xl font-extrabold">Hôm nay bé <span class="text-accent">chơi gì</span>?</h1>
        ${total ? html`<p class="mt-2 font-display text-xl font-bold">Bé đã có ⭐ ${total} sao</p>` : null}
      </div>
      ${CORNERS.map(
        (c) => html`<${Corner} key=${c.id} icon=${c.icon} title=${c.title}>
          ${LEARN_GAMES.filter((g) => g.corner === c.id).map(
            (g) => html`<${Tile}
              key=${g.id}
              to=${`/hoc/${g.id}`}
              icon=${g.icon}
              title=${g.title}
              desc=${g.desc}
              color=${g.color}
              stars=${sumStars(getStars(g.id))}
              maxStars=${g.levels.length * 3}
            />`
          )}
        <//>`
      )}
      <${Corner} icon="🌍" title="Thế giới">
        ${WORLD.map((w) => html`<${Tile} key=${w.to} ...${w} />`)}
      <//>
    </div>
  `
}
