import HeatmapGrid from "./HeatmapGrid"
import HeatmapLegend from "./HeatmapLegend"
export default function HeatmapContainer() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">
        Activity Heatmap
      </h2>

      <HeatmapGrid />
      <HeatmapLegend />
    </div>
  )
}