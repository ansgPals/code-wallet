import dayjs from "dayjs";
import { Suspense } from "react";
import echarts from "@/libs/echarts";
import { ReactECharts } from "@/libs/echartsForReact";
import styled from "@emotion/styled";

type StatusCount = {
  status: string;
  count: number;
};

type StatusTimeline = {
  totalTagCount: number;
  timestamp: number;
  statusCountData: StatusCount[];
};

type TooltipParamsItem = {
  axisValue: number;
  value: number | [number, number];
  seriesName: string;
  data?: { rawCount?: number; total?: number };
};

type TooltipParams = TooltipParamsItem[] | TooltipParamsItem;

type StackedBarProps = {
  dataList: StatusTimeline[];
};

export default function StackedBar(props: StackedBarProps) {
  const { dataList } = props;

  const statuses = [
    { label: "OK", color: "#13c690" },
    { label: "ERROR", color: "rgb(238, 104, 104)" },
    { label: "UNKNOWN", color: "#747474" },
  ];

  const series = statuses.map((status) => ({
    name: status.label,
    type: "bar",
    stack: "total",
    barWidth: "30px",
    label: { show: false },
    itemStyle: {
      color: status.color,
    },
    data: dataList.map((item) => {
      const statusItem = item.statusCountData.find(
        (entry) => entry.status === status.label
      );
      const count = statusItem?.count ?? 0;
      const total = item.totalTagCount || 0;

      return {
        value: [item.timestamp, count],
        rawCount: count,
        total,
      };
    }),
  }));

  const option = {
    label: {
      show: true,
      formatter: (params: TooltipParams) => {
        return `${params}%`;
      },
    },
    animation: false,
    tooltip: {
      trigger: "axis",
      formatter: (params: TooltipParams) => {
        if (!Array.isArray(params) || params.length === 0) return "";
        const time = dayjs(params[0].axisValue).format("HH:mm:ss");
        const total = params[0].data?.total ?? 0;
        const items = params
          .map((p) => {
            const count = p.data?.rawCount ?? 0;
            const percent = total ? (count / total) * 100 : 0;

            return `${p.seriesName}: ${count} (${Number(percent).toFixed(1)}%)`;
          })
          .join("<br/>");
        return `<div style="font-weight:600;margin-bottom:4px">${time}</div>
          <div style="font-size:11px;color:#888">Total: ${total}</div>
          <div style="margin-top:4px">${items}</div>`;
      },
    },
    series: series,
    xAxis: {
      type: "time",
      boundaryGap: true,
    },
    yAxis: {
      type: "value",
      max: dataList.reduce((max, item) => Math.max(max, item.totalTagCount), 0),
      axisLabel: {
        formatter: (value: number) => `${value}`,
      },
    },
    grid: {
      left: 0,
      right: "10px",
      top: "15px",
      bottom: "30px",
      containLabel: true,
    },
    legend: {
      data: statuses.map((status) => status.label),
      bottom: "0px",
      textStyle: {
        fontSize: 12,
        color: "#000",
      },
    },
  };
  return (
    <StyledChartWrapper>
      <Suspense fallback={null}>
        <ReactECharts echarts={echarts} option={option} />
      </Suspense>
    </StyledChartWrapper>
  );
}
const StyledChartWrapper = styled.div`
  width: 100%;
  height: 100%;
  padding: 10px;
  > div {
    width: 100% !important;
    height: 100% !important;
  }
`;
