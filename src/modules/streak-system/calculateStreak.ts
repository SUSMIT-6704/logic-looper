import dayjs from "dayjs"

export function calculateStreak(activityMap: any) {

  let streak = 0

  let current = dayjs()

  while (true) {

    const date = current.format("YYYY-MM-DD")

    const activity = activityMap[date]

    if (!activity || !activity.solved) break

    streak++

    current = current.subtract(1, "day")

  }

  return streak

}