export function seedToNumber(seed: string) {

  let sum = 0

  for (let i = 0; i < seed.length; i++) {

    sum += seed.charCodeAt(i)

  }

  return sum

}