function calculateElo(winnerElo, loserElo) {
  const K = 32

  const expectedWin = 1 / (1 + Math.pow(10, (loserElo - winnerElo) / 400))

  const newWinner = winnerElo + K * (1 - expectedWin)
  const newLoser = loserElo + K * (0 - (1 - expectedWin))

  return {
    winner: Math.round(newWinner),
    loser: Math.round(newLoser)
  }
}

module.exports = { calculateElo }