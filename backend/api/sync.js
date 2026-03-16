import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"

const connectionString = process.env.DATABASE_URL

const adapter = new PrismaPg({ connectionString })

const prisma = new PrismaClient({
  adapter
})

export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  try {

    const { userId, date, score, timeTaken } = req.body

    if (!userId || !date) {

      return res.status(400).json({
        error: "Invalid request"
      })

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

}