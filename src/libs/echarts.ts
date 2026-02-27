import * as echarts from "echarts/core";

// Re-export instance type for refs (e.g. getEchartsInstance())
export type ECharts = ReturnType<typeof echarts.init>;

// Charts used in project: Heatmap(StatusHeatMap), Line, Bar, Pie, Gauge
import {
  HeatmapChart,
  LineChart,
  BarChart,
  PieChart,
  GaugeChart,
} from "echarts/charts";

// Components used: Grid, Tooltip, VisualMap(heatmap), Legend, DataZoom(RealtimeLineChart)
import {
  GridComponent,
  TooltipComponent,
  VisualMapComponent,
  LegendComponent,
  DataZoomComponent,
} from "echarts/components";

// renderer
import { CanvasRenderer } from "echarts/renderers";

echarts.use([
  HeatmapChart,
  LineChart,
  BarChart,
  PieChart,
  GaugeChart,
  GridComponent,
  TooltipComponent,
  VisualMapComponent,
  LegendComponent,
  DataZoomComponent,
  CanvasRenderer,
]);

export default echarts;
