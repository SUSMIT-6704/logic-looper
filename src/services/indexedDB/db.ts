import { openDB } from "idb"

export const dbPromise = openDB("logicLooperDB", 1, {

  upgrade(db) {

    if (!db.objectStoreNames.contains("dailyActivity")) {

      db.createObjectStore("dailyActivity", {
        keyPath: "date"
      })

    }

  }

})

export async function saveActivity(activity: any) {

  const db = await dbPromise

  await db.put("dailyActivity", activity)

}

export async function getAllActivity() {

  const db = await dbPromise

  return db.getAll("dailyActivity")

}