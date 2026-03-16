import SHA256 from "crypto-js/sha256"
import dayjs from "dayjs"

const SECRET_KEY = "logic_looper_secret"

export function generateDailySeed() {

  const today = dayjs().format("YYYY-MM-DD")

  const hash = SHA256(today + SECRET_KEY).toString()

  return hash

}