require("dotenv").config()
const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors({
  origin: "*", // потом сузим
}))

app.use(express.json())

// HEALTH CHECK
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "CounterMine Faceit Backend"
  })
})

// TEMP AUTH (позже заменим на Cherry OAuth verify)
app.post("/auth/login", (req, res) => {
  const { username } = req.body

  if (!username) {
    return res.status(400).json({ error: "no username" })
  }

  res.json({
    user: {
      id: username,
      name: username
    },
    token: "dev-token-" + username
  })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`)
})