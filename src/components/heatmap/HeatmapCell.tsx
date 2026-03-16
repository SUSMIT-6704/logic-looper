import dayjs from "dayjs"
import { intensityColors } from "../../utils/intensityMapper"
import { useState } from "react"
import Tooltip from "./Tooltip"

interface Props {
  date: string
  level?: number
  activity?: any
}

export default function HeatmapCell({ date, level = 0, activity }: Props) {

  const [hovered, setHovered] = useState(false)

  const today = dayjs().format("YYYY-MM-DD")
  const isToday = date === today

  const color = intensityColors[level]

  const animate = activity ? "animate-heatmapPulse" : ""

  return (

    <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >

      <div
        key={date + level}
        className={`w-5 h-5 rounded-sm ${color} ${animate} ${
          isToday ? "border border-blue-500" : ""
        }`}
      />

      {hovered && (
        <Tooltip
          date={date}
          activity={activity}
        />
      )}

    </div>

  )

}