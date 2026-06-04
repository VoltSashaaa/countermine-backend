const { queue } = require("./queue")

function findMatch() {
  if (queue.length < 2) return null

  // сортируем по ELO
  const sorted = [...queue].sort((a, b) => a.elo - b.elo)

  const teamA = []
  const teamB = []

  sorted.forEach((p, i) => {
    if (i % 2 === 0) teamA.push(p)
    else teamB.push(p)
  })

  return { teamA, teamB }
}

module.exports = { findMatch }