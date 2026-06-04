const queue = []

function joinQueue(player) {
  queue.push({
    ...player,
    joinedAt: Date.now()
  })
}

function getQueue() {
  return queue
}

function removeFromQueue(userId) {
  const index = queue.findIndex(p => p.userId === userId)
  if (index !== -1) queue.splice(index, 1)
}

module.exports = {
  joinQueue,
  getQueue,
  removeFromQueue,
  queue
}