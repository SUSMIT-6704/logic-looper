export function generateSequencePuzzle(seedNumber: number, _difficulty: number) {

  const base = (seedNumber % 5) + 2

  const sequence = [
    base,
    base * 2,
    base * 3,
    base * 4
  ]

  const answer = base * 5

  return {
    type: "sequence",
    sequence,
    answer
  }

}