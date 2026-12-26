// Tìm đường qua các nước láng giềng trên đất liền (duyệt theo chiều rộng - BFS).

// { VN: ['KH', 'CN', 'LA'], ... } — chỉ gồm nước có ít nhất một láng giềng.
export function buildGraph(countries) {
  return Object.fromEntries(countries.filter((c) => c.hasVi && c.neighbors.length).map((c) => [c.code, c.neighbors]))
}

// Số bước ngắn nhất từ `from` tới mọi nước đi tới được.
export function distancesFrom(graph, from) {
  const dist = { [from]: 0 }
  const queue = [from]
  for (let i = 0; i < queue.length; i++) {
    for (const next of graph[queue[i]] || []) {
      if (next in dist) continue
      dist[next] = dist[queue[i]] + 1
      queue.push(next)
    }
  }
  return dist
}

// Một đường đi ngắn nhất, gồm cả hai đầu; null nếu không có đường.
export function shortestPath(graph, from, to) {
  const dist = distancesFrom(graph, to)
  if (!(from in dist)) return null
  const path = [from]
  while (path[path.length - 1] !== to) {
    const here = path[path.length - 1]
    path.push(graph[here].find((n) => dist[n] === dist[here] - 1))
  }
  return path
}

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

// Chọn ngẫu nhiên điểm đi và đích cách nhau từ `min` đến `max` bước.
export function makeTrip(graph, { min, max, from = null }) {
  const codes = Object.keys(graph)
  for (let i = 0; i < 300; i++) {
    const start = from || pick(codes)
    const dist = distancesFrom(graph, start)
    const targets = codes.filter((c) => dist[c] >= min && dist[c] <= max)
    if (targets.length) {
      const target = pick(targets)
      return { start, target, best: dist[target] }
    }
  }
  return null
}
