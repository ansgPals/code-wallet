import type { Channel, Device } from "@/types/monitoring";

import {
  HEATMAP_CHANNEL_DISPLAY_STATUS_COLORS,
  HEATMAP_DEVICE_STATUS_COLORS,
} from "@/constants/styleObj";
import type { CustomThemeType } from "@/styles/theme";
import type { HeatmapData } from "@/types/api/mvp1/channels";
import {
  buildHeatmapAxisData,
  getHeatmapChannelDisplayStatus,
  getHeatmapDeviceStatusCountObject,
  wrapHeatmapText,
} from "@/utils/heatmap";

interface ChannelHeatmapOptionParams {
  channels: HeatmapData[];
  cols: number;
  rows: number;
  cellSize: number;
  themeColors: CustomThemeType["colors"]["light"];
}

interface DeviceHeatmapOptionParams {
  channel: Channel;
  cols: number;
  rows: number;
  cellSize: number;
  silent?: boolean;
  themeColors: CustomThemeType["colors"]["light"];
}
const buildHeatmapBaseOption = ({
  cols,
  rows,
  themeColors,
}: {
  cols: number;
  rows: number;
  themeColors: CustomThemeType["colors"]["light"];
}) => ({
  animation: false,
  grid: { left: 4, right: 4, top: 4, bottom: 4, containLabel: false },
  xAxis: {
    type: "category",
    data: buildHeatmapAxisData(cols),
    axisLabel: { show: false },
    axisTick: { show: false },
    axisLine: { show: false },
    splitLine: { show: false },
  },
  yAxis: {
    type: "category",
    data: buildHeatmapAxisData(rows),
    inverse: true,
    axisLabel: { show: false },
    axisTick: { show: false },
    axisLine: { show: false },
    splitLine: { show: false },
  },
  visualMap: {
    type: "piecewise",
    show: false,
    dimension: 2,
    pieces: [{ value: 0, color: themeColors.neutrals900 }],
  },
});

const buildHeatmapLabel = ({
  cellSize,
  themeColors,
}: {
  cellSize: number;
  themeColors: CustomThemeType["colors"]["light"];
}) => {
  const showLabel = cellSize >= 80;

  return {
    show: showLabel,
    formatter: (params: {
      data: { meta: { name: string; status: string } };
    }) => {
      const { name, status } = params.data.meta;
      return `{name|${wrapHeatmapText(name, cellSize, 2)}}\n{status|${status}}`;
    },
    color: themeColors.white,
    fontWeight: "bold",
    fontSize: Math.min(12, cellSize * 0.4),
    rich: {
      name: {
        color: themeColors.white,
        fontWeight: "bold",
        padding: [7, 3.5, 5, 3.5],
        borderRadius: 4,
        fontSize: Math.min(12, cellSize * 0.1),
      },
      status: {
        color: themeColors.white,
        fontWeight: "bold",
        padding: [7, 3.5, 5, 3.5],
        fontSize: Math.min(12, cellSize * 0.1),
      },
    },
  };
};

export const buildChannelHeatmapOption = ({
  channels,
  cols,
  rows,
  cellSize,
  themeColors,
}: ChannelHeatmapOptionParams) => {
  const gridData = channels.map((channel, index) => {
    const x = index % cols;
    const y = Math.floor(index / cols);

    const displayStatus = getHeatmapChannelDisplayStatus(channel);
    const color =
      themeColors[
        HEATMAP_CHANNEL_DISPLAY_STATUS_COLORS[
          displayStatus
        ] as keyof typeof themeColors
      ];

    return {
      meta: channel,
      value: [x, y, 0, index],
      itemStyle: { color, opacity: 1 },
    };
  });

  return {
    ...buildHeatmapBaseOption({ cols, rows, themeColors }),
    tooltip: {
      trigger: "item",
      confine: true,
      renderMode: "richText",
      hideDelay: 0,
      showDelay: 0,
      backgroundColor: themeColors.white,
      textStyle: { color: themeColors.neutrals900 },
      formatter: (params: { data: { meta: HeatmapData } }) => {
        const channel = params.data.meta;
        if (!channel) return "";

        const statusLabel =
          channel.status === "CONNECTED"
            ? getHeatmapChannelDisplayStatus(channel)
            : channel.status;

        const deviceStatusCount = getHeatmapDeviceStatusCountObject(
          channel.devices
        );

        const deviceStatusLines = Object.entries(deviceStatusCount)
          .map(([k, v]) => `- ${k}: ${v}`)
          .join("\n");

        return [
          channel.name,
          `Status: ${statusLabel}`,
          `Devices: ${channel.devices.length}`,
          deviceStatusLines,
        ].join("\n");
      },
    },
    series: [
      {
        type: "heatmap",
        data: gridData,
        cellSize: [cellSize, cellSize],
        label: buildHeatmapLabel({ cellSize, themeColors }),
        itemStyle: {
          borderWidth: 1,
          borderColor: themeColors.white,
          borderRadius: 4,
        },
        emphasis: {
          itemStyle: {
            borderColor: themeColors.white,
            shadowBlur: 11,
            shadowColor: "rgba(0,0,0,0.03)",
          },
        },
        animation: false,
        progressive: 0,
      },
    ],
  };
};
export const buildDeviceHeatmapOption = ({
  channel,
  cols,
  rows,
  cellSize,
  silent = false,
  themeColors,
}: DeviceHeatmapOptionParams) => {
  const gridData = channel.devices.map((device, index) => {
    const x = index % cols;
    const y = Math.floor(index / cols);

    return {
      meta: device,
      value: [x, y, 0, index],
      itemStyle: {
        color:
          themeColors[
            HEATMAP_DEVICE_STATUS_COLORS[
              device.status
            ] as keyof typeof themeColors
          ],
        opacity: 1,
      },
    };
  });

  return {
    ...buildHeatmapBaseOption({ cols, rows, themeColors }),
    tooltip: {
      trigger: "item",
      confine: true,
      renderMode: "richText",
      hideDelay: 0,
      showDelay: 0,
      formatter: (params: { data: { meta: Device } }) => {
        const device = params.data.meta;
        if (!device) return "";
        return [device.name, `Status: ${device.status}`].join("\n");
      },
    },
    series: [
      {
        type: "heatmap",
        data: gridData,
        cellSize: [cellSize, cellSize],
        label: buildHeatmapLabel({ cellSize, themeColors }),
        silent,
        itemStyle: {
          borderWidth: 1,
          borderColor: themeColors.white,
        },
        animation: false,
        progressive: 0,
      },
    ],
  };
};
