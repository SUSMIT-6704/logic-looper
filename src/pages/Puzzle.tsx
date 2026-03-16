import { useState, useEffect } from "react"
import dayjs from "dayjs"
import { useNavigate } from "react-router-dom"

import { saveActivity } from "../services/indexedDB/db"

import { getUserStats } from "../modules/puzzle-engine/getUserStats"
import { getDifficulty } from "../modules/puzzle-engine/difficultySelector"
import { generateDailyPuzzle } from "../modules/puzzle-engine/generateDailyPuzzle"
import { syncDailyScore } from "../services/api/syncDailyScore"

export default function Puzzle() {

  const navigate = useNavigate()

  const [answer, setAnswer] = useState("")
  const [completed, setCompleted] = useState(false)
  const [startTime] = useState(Date.now())
  const [puzzle, setPuzzle] = useState<any>(null)
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {

    const loadPuzzle = async () => {

      try {

        const stats = await getUserStats()

        const difficulty = getDifficulty(stats)

        const generatedPuzzle = generateDailyPuzzle(difficulty)

        setPuzzle(generatedPuzzle)

      } catch (error) {

        console.error("Puzzle loading error:", error)

      }

    }

    loadPuzzle()

  }, [])
  useEffect(() => {

  const interval = setInterval(() => {

    setElapsed(Math.floor((Date.now() - startTime) / 1000))

  }, 1000)

  return () => clearInterval(interval)

}, [startTime])


  if (!puzzle) {
    return (
      <div className="p-8 text-lg">
        Loading puzzle...
      </div>
    )
  }

  const correctAnswer = puzzle.answer.toString()

  async function checkAnswer() {

    if (answer === correctAnswer) {

      const solveTime = Math.floor(
        (Date.now() - startTime) / 1000
      )
      const difficultyMultiplier = puzzle.type === "sequence" ? 1 : 1.2

const score = Math.max(
  40,
  Math.floor((100 - solveTime * 2) * difficultyMultiplier)
)

      const today = dayjs().format("YYYY-MM-DD")

      await saveActivity({
        date: today,
        solved: true,
        score: score,
        difficulty: puzzle.type === "pattern" ? 2 : 1,
        timeTaken: solveTime,
        synced: false
      })
      await syncDailyScore({
  userId: "guest-user",
  date: today,
  score: score,
  timeTaken: solveTime
})


      setCompleted(true)

      setTimeout(() => {

        navigate("/dashboard")

      }, 1200)

    } else {

      alert("Incorrect answer")

    }

  }

  return (

    <div className="p-8 max-w-xl mx-auto">

      <h1 className="text-2xl font-bold mb-6">
        Daily Puzzle
      </h1>
      <div className="text-gray-600 mb-4">
  ⏱ Time: {elapsed}s
</div>

      <p className="mb-4">
        Find the missing number:
      </p>

<div className="text-xl mb-6">

  {puzzle.type === "sequence" && (
    <>
      {puzzle.sequence.join(" • ")} • ?
    </>
  )}

  {puzzle.type === "pattern" && (
    <>
      {puzzle.pattern.join(" • ")} • ?
    </>
  )}

</div>

      <input
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        className="border p-2 rounded w-full mb-4"
        placeholder="Enter your answer"
      />

      <button
        onClick={checkAnswer}
        className="px-4 py-2 rounded text-white"
        style={{ backgroundColor: "#414BEA" }}
      >
        Submit Answer
      </button>

      {completed && (

        <div className="mt-6 text-green-600 font-semibold">
          ✅ Puzzle Completed!
        </div>

      )}

    </div>

  )

}