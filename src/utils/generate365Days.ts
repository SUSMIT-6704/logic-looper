import dayjs from "dayjs"

export function generate365Days() {

  const startOfYear = dayjs().startOf("year")

  const days: string[] = []

  for (let i = 0; i < 365; i++) {

    days.push(
      startOfYear.add(i, "day").format("YYYY-MM-DD")
    )

  }

  return days
}