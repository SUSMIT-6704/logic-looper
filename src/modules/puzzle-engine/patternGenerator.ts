export function generatePatternPuzzle(seedNumber: number) {

  const base = (seedNumber % 4) + 2

  const pattern = [
    base,
    base + 2,
    base + 4,
    base + 6
  ]

  const answer = base + 8

  return {
    type: "pattern",
    pattern,
    answer
  }

}