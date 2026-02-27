import type { HeatmapData } from "@/types/api/mvp1/channels";
import type { ChannelDisplayState, Device } from "@/types/monitoring";

export const heatmapCalcGridLayout = (
  containerWidth: number,
  containerHeight: number,
  itemCount: number,
  minCellSize: number = 10,
  maxCols: number = 100
) => {
  if (containerWidth <= 0 || containerHeight <= 0 || itemCount <= 0) {
    return { cols: 1, rows: 1, cellSize: minCellSize };
  }
  const containerRatio = containerWidth / containerHeight;

  let cols = Math.ceil(Math.sqrt(itemCount * containerRatio));

  const maxFitCols = Math.floor(containerWidth / minCellSize);
  cols = Math.max(1, Math.min(cols, itemCount, maxFitCols, maxCols));

  const rows = Math.ceil(itemCount / cols);

  const cellSize = Math.floor(
    Math.min(containerWidth / cols, containerHeight / rows)
  );

  return {
    cols,
    rows,
    cellSize: Math.max(cellSize, minCellSize),
  };
};

export const getHeatmapDeviceStatusCountObject = (devices: Device[]) => {
  const deviceStatusCount = {
    OK: 0,
    WARNING: 0,
    ERROR: 0,
    UNKNOWN: 0,
    DISABLED: 0,
  };

  devices.forEach((device) => {
    deviceStatusCount[device.status]++;
  });

  return deviceStatusCount;
};

export const getHeatmapChannelDisplayStatus = (channel: HeatmapData) => {
  const counts = getHeatmapDeviceStatusCountObject(channel.devices);
  let connectedStatus: ChannelDisplayState =
    channel.status as ChannelDisplayState;
  if (channel.status === "CONNECTED") {
    const errorCount = counts.ERROR ?? 0;
    const warningCount = counts.WARNING ?? 0;
    if (errorCount > 0) {
      connectedStatus = "CONNECTED_ERROR";
    } else if (warningCount > 0) {
      connectedStatus = "CONNECTED_WARNING";
    } else {
      connectedStatus = "CONNECTED_OK";
    }
  }
  return connectedStatus;
};

export const buildHeatmapAxisData = (count: number) =>
  Array.from({ length: count }, (_, index) => index);

export const wrapHeatmapText = (
  text: string,
  cellSize: number,
  maxLines: number = 2
) => {
  const maxCharsPerLine = Math.floor(cellSize / 7);
  const lines: string[] = [];
  const totalLines = Math.ceil(text.length / maxCharsPerLine);

  for (let i = 0; i < text.length; i += maxCharsPerLine) {
    const lineIndex = lines.length;
    const isLastAllowedLine = lineIndex === maxLines - 1;

    if (isLastAllowedLine && totalLines > maxLines) {
      // 마지막 줄 + 더 남은 텍스트 있음 → ...
      const sliceEnd = i + maxCharsPerLine - 3; // ... 자리 확보
      lines.push(text.slice(i, sliceEnd) + "...");
      break;
    }

    lines.push(text.slice(i, i + maxCharsPerLine));
    if (lines.length === maxLines) break;
  }

  return lines.join("\n");
};
