import { generateDailySeed } from "./seedGenerator"
import { seedToNumber } from "./seedToNumber"

export function getPuzzleType() {

  const seed = generateDailySeed()

  const number = seedToNumber(seed)

  const types = [
    "sequence",
    "pattern"
  ]

  const index = number % types.length

  return types[index]

}