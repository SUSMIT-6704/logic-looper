export const intensityColors: any = {

  0: "bg-gray-200",
  1: "bg-green-200",
  2: "bg-green-400",
  3: "bg-green-600",
  4: "bg-green-800"

}

export function getIntensityLevel(activity: any) {

  if (!activity) return 0

  const { score, difficulty } = activity

  if (score >= 95) return 4

  if (difficulty >= 3) return 3

  if (difficulty === 2) return 2

  return 1

}