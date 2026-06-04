const parties = new Map()

function createParty(leaderId) {
  const id = "party_" + Date.now()

  const party = {
    id,
    leader: leaderId,
    members: [leaderId],
    createdAt: new Date().toISOString()
  }

  parties.set(id, party)

  return party
}

function inviteToParty(partyId, userId) {
  const party = parties.get(partyId)

  if (!party) {
    return null
  }

  if (!party.members.includes(userId)) {
    party.members.push(userId)
  }

  return party
}

function getParty(partyId) {
  return parties.get(partyId)
}

module.exports = {
  createParty,
  inviteToParty,
  getParty
}