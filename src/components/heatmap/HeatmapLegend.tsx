export default function HeatmapLegend() {

  const colors = [
    "bg-gray-200",
    "bg-green-200",
    "bg-green-400",
    "bg-green-600",
    "bg-green-800"
  ]

  return (

    <div className="flex items-center gap-2 text-sm mt-4">

      <span>Less</span>

      <div className="flex gap-1">

        {colors.map((color, index) => (

          <div
            key={index}
            className={`w-4 h-4 rounded-sm ${color}`}
          />

        ))}

      </div>

      <span>More</span>

    </div>

  )

}