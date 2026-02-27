import { type MenuList } from "@/types";

import { IconHeartRateMonitor, IconBrandDatabricks } from "@/assets/icons";
import ChartExamplePage from "@/pages/components/charts/chart-example";
import ReactHookFormPage from "@/pages/hooks/react-hook-form";
import QuerySearchPage from "@/pages/feature/query-search";
import HeatmapPage from "@/pages/feature/heatmap";
import RealtimeChartPage from "@/pages/components/charts/realtime-chart";
import CalculationPage from "@/pages/feature/calulation";
export const menuList: MenuList = [
  {
    category: "Hook",
    menu: [
      {
        title: "Hook",
        route: "/hook",
        icon: IconHeartRateMonitor,
        subMenu: [
          {
            title: "React Hook Form",
            route: "/hook/react-hook-form",
            component: ReactHookFormPage,
          },
        ],
      },
      {
        title: "Components",
        route: "/components",
        icon: IconBrandDatabricks,
        subMenu: [
          {
            title: "Chart",
            route: "/components/chart",
            component: ChartExamplePage,
          },
          {
            title: "Realtime Chart",
            route: "/components/realtime-chart",
            component: RealtimeChartPage,
          },
        ],
      },
      {
        title: "Feature",
        route: "/feature",
        icon: IconBrandDatabricks,
        subMenu: [
          {
            title: "HeatMap",
            route: "/feature/heatmap",
            component: HeatmapPage,
          },
          {
            title: "Query Search",
            route: "/feature/query-search",
            component: QuerySearchPage,
          },
          {
            title: "Calculation-Tag",
            route: "/feature/calculation",
            component: CalculationPage,
          },
        ],
      },
    ],
  },
];
