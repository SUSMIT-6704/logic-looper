require("dotenv").config()

const express = require("express")
const cors = require("cors")

const { PrismaClient } = require("@prisma/client")
const { PrismaPg } = require("@prisma/adapter-pg")

const connectionString = process.env.DATABASE_URL

const adapter = new PrismaPg({ connectionString })

const prisma = new PrismaClient({
  adapter
})

const app = express()

app.use(cors())
app.use(express.json())

// Health check
app.get("/", (req, res) => {
  res.send("Logic Looper Backend Running")
})

/*
SYNC DAILY SCORE
*/
app.post("/sync/daily-scores", async (req, res) => {

  try {

    const { userId, date, score, timeTaken } = req.body

    if (!userId || !date) {
      return res.status(400).json({ error: "Invalid request" })
    }

    const result = await prisma.dailyScore.upsert({
      where: {
        userId_date: {
          userId,
          date: new Date(date)
        }
      },

      update: {
        score,
        timeTaken
      },

      create: {
        userId,
        date: new Date(date),
        score,
        timeTaken
      }
    })

    res.json({
      success: true,
      data: result
    })

  } catch (error) {

    console.error(error)

    res.status(500).json({
      error: "Server error"
    })

  }

})

const PORT = 4000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})