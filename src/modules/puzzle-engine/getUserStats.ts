import { getAllActivity } from "../../services/indexedDB/db"

export async function getUserStats() {

  const activities = await getAllActivity()

  const solved = activities.filter(
    (a:any) => a.solved
  )

  if (solved.length === 0) {

    return {
      puzzlesSolved: 0,
      avgTime: 60
    }

  }

  const totalTime = solved.reduce(
    (sum:any, a:any) => sum + (a.timeTaken || 0),
    0
  )

  const avgTime = totalTime / solved.length

  return {
    puzzlesSolved: solved.length,
    avgTime
  }

}