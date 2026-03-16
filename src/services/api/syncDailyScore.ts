export async function syncDailyScore(data: any) {

  try {

    const response = await fetch(
      "/api/sync",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      }
    )

    return await response.json()

  } catch (error) {

    console.error("Sync failed:", error)

  }

}