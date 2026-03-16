import dayjs from "dayjs"

export function generateMonthLabels(days: string[]) {

  const labels: { weekIndex: number; label: string }[] = []

  days.forEach((date, index) => {

    const month = dayjs(date).format("MMM")

    const prevMonth =
      index > 0 ? dayjs(days[index - 1]).format("MMM") : null

    if (month !== prevMonth) {

      labels.push({
        weekIndex: Math.floor(index / 7),
        label: month
      })

    }

  })

  return labels

}