import { useEffect, useState } from "react"
import { generate365Days } from "../../utils/generate365Days"
import { generateMonthLabels } from "../../utils/generateMonthLabels"
import { getAllActivity } from "../../services/indexedDB/db"
import { getIntensityLevel } from "../../utils/intensityMapper"
import HeatmapCell from "./HeatmapCell"

export default function HeatmapGrid() {

  const days = generate365Days()
  const monthLabels = generateMonthLabels(days)

  const [activityMap, setActivityMap] = useState<any>({})

  useEffect(() => {

    async function loadActivity() {

      const activities = await getAllActivity()

      const map: any = {}

      activities.forEach((a: any) => {
        map[a.date] = a
      })

      setActivityMap(map)

    }

    loadActivity()

  }, [])

  const weeks: string[][] = []

  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7))
  }

  return (

    <div>

      {/* Month Labels */}
      <div className="flex gap-1 mb-2">

        {weeks.map((_, weekIndex) => {

          const label = monthLabels.find(
            (m) => m.weekIndex === weekIndex
          )

          return (
            <div key={weekIndex} className="w-5 text-xs text-gray-500">
              {label ? label.label : ""}
            </div>
          )

        })}

      </div>

      {/* Heatmap Grid */}
      <div className="flex gap-1">

        {weeks.map((week, weekIndex) => (

          <div key={weekIndex} className="flex flex-col gap-1">

            {week.map((date) => {

              const activity = activityMap[date]
              const level = getIntensityLevel(activity)

              return (
                <HeatmapCell
                  key={date}
                  date={date}
                  level={level}
                  activity={activity}
                />
              )

            })}

          </div>

        ))}

      </div>

    </div>

  )

}