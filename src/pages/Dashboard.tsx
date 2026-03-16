import HeatmapContainer from "../components/heatmap/HeatmapContainer"
import { saveActivity, getAllActivity } from "../services/indexedDB/db"
import dayjs from "dayjs"
import { useEffect, useState } from "react"
import { calculateStreak } from "../modules/streak-system/calculateStreak"
import { Link } from "react-router-dom"
export default function Dashboard() {

  const [streak, setStreak] = useState(0)

  async function loadStreak() {

    const activities = await getAllActivity()

    const map: any = {}

    activities.forEach((a: any) => {
      map[a.date] = a
    })

    const streakCount = calculateStreak(map)

    setStreak(streakCount)

  }

  async function testActivity() {
    console.log("Button Clicked")

    const today = dayjs().format("YYYY-MM-DD")

    await saveActivity({
      date: today,
      solved: true,
      score: Math.floor(Math.random()*100),
      difficulty: Math.floor(Math.random() * 3) + 1,
      timeTaken: Math.floor(Math.random() * 60),
      synced: false
    })
    console.log("Activity Saved")

    await loadStreak()
    window.location.reload()

  }

  useEffect(() => {

    loadStreak()

  }, [])

  return (

    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Dashboard
      </h1>
      {/* BUTTON SECTION */}
    <div className="flex gap-4 mb-6">

      <Link
        to="/puzzle"
        className="px-4 py-2 rounded text-white font-medium"
        style={{ backgroundColor: "#414BEA" }}
      >
        Play Today's Puzzle
      </Link>

      <button
        onClick={testActivity}
        className="px-4 py-2 rounded text-white font-medium"
        style={{ backgroundColor: "#414BEA" }}
      >
        Simulate Puzzle Completion
      </button>

    </div>

    <div className="mb-4 text-lg font-semibold flex items-center gap-2">

        <span className="animate-fireGlow">
        🔥
        </span>

        <span>
        Current Streak: {streak} days
        </span>

    </div>

      <HeatmapContainer />

    </div>

  )

}