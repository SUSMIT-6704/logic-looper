export function getDifficulty(stats: any) {

  const solved = stats.puzzlesSolved
  const avgTime = stats.avgTime

  if (solved < 5) return 1

  if (avgTime < 10) return 4

  if (avgTime < 20) return 3

  if (avgTime < 40) return 2

  return 1

}