import { generateDailySeed } from "./seedGenerator"
import { seedToNumber } from "./seedToNumber"

import { generateSequencePuzzle } from "./sequenceGenerator"
import { generatePatternPuzzle } from "./patternGenerator"

import { getPuzzleType } from "./puzzleTypeSelector"

export function generateDailyPuzzle(difficulty: number) {

  const seed = generateDailySeed()

  const seedNumber = seedToNumber(seed)

  const type = getPuzzleType()

  if (type === "pattern") {

    return generatePatternPuzzle(seedNumber)

  }

  return generateSequencePuzzle(seedNumber, difficulty)

}