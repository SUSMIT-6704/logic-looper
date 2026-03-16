interface Props {
  date: string
  activity?: any
}

export default function Tooltip({ date, activity }: Props) {

  return (

    <div className="absolute z-10 bg-black text-white text-xs rounded px-2 py-1 shadow">

      <div className="font-semibold">
        {date}
      </div>

      {activity ? (
        <div>

          <div>Score: {activity.score}</div>
          <div>Time: {activity.timeTaken}s</div>
          <div>Difficulty: {activity.difficulty}</div>

        </div>
      ) : (
        <div>No activity</div>
      )}

    </div>

  )

}