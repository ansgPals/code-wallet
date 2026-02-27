import dayjs from "dayjs";
import React, { useState, useRef, useMemo, useEffect } from "react";
import echarts from "@/libs/echarts";
import { ReactECharts } from "@/libs/echartsForReact";
import styled from "@emotion/styled";
import Loading from "@/components/commons/Loading";
import { useParams } from "react-router-dom";
type DeviceTagData = {
  id: string;
  name: string;
  data: {
    timestamp: number;
    value: number;
  }[];
};
interface DataPoint {
  timestamp: number;
  value: number;
}

interface DataZoomEvent {
  batch: { start: number; end: number }[];
}

interface LegendSelectChangedEvent {
  selected: Record<string, boolean>;
}

interface TooltipParamsItem {
  axisValue: number;
  value: number | [number, number];
  seriesName: string;
  color?: string;
}

type TooltipParams = TooltipParamsItem[] | TooltipParamsItem;

interface RealtimeLineChartProps {
  DISPLAY_COUNT: number;
  dataList: DeviceTagData[] | [];
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  emptyDataMessage?: string;
  isLegendVisible?: boolean;
}

const MAX_RENDER_POINTS = 5000;
const MAX_TOOLTIP_ITEMS = 10;

export default function RealtimeLineChart(props: RealtimeLineChartProps) {
  const {
    DISPLAY_COUNT = 10,
    dataList,
    isLoading,
    isError,
    errorMessage = "데이터를 불러오는데 실패했습니다.",
    isLegendVisible = true,
  } = props;

  const chartRef = useRef<React.ComponentRef<typeof ReactECharts>>(null);
  const [legendSelected, setLegendSelected] = useState<Record<string, boolean>>(
    {}
  );

  // 유저가 직접 줌하면 true
  const isZoomedRef = useRef(false);

  const { deviceId } = useParams();

  const downsample = (data: DataPoint[], target: number): DataPoint[] => {
    if (data.length <= target) return data;
    const step = data.length / target;
    return Array.from(
      { length: target },
      (_, i) => data[Math.floor(i * step)]
    ).map((d, i, arr) => (i === arr.length - 1 ? data[data.length - 1] : d));
  };

  const onEvents = {
    dataZoom: (e: DataZoomEvent) => {
      if (e?.batch?.[0]) {
        isZoomedRef.current = true;
      }
    },
    legendselectchanged: (e: LegendSelectChangedEvent) => {
      setLegendSelected(e.selected);
    },
  };

  const toggleAll = () => {
    const chart = chartRef.current?.getEchartsInstance();
    if (!chart) return;

    const allOn = Object.values(legendSelected).every(Boolean);
    const selected = allOn
      ? Object.fromEntries(dataList.map((d) => [d.name, false]))
      : Object.fromEntries(dataList.map((d) => [d.name, true]));

    setLegendSelected(selected);

    chart.setOption(
      {
        legend: {
          ...baseOption.legend,
          selected,
        },
      },
      { replaceMerge: ["legend"], silent: true }
    );
  };

  const resetPanZoom = () => {
    const chart = chartRef.current?.getEchartsInstance();
    if (!chart) return;

    const base = dataList[0].data;
    const visible = base.slice(-DISPLAY_COUNT);

    chart.dispatchAction({
      type: "dataZoom",
      dataZoomIndex: 0,
      startValue: visible[0].timestamp,
      endValue: visible[visible.length - 1].timestamp,
    });

    isZoomedRef.current = false;
  };

  const baseOption = useMemo(
    () => ({
      animation: false,
      // 그래프 영역 설정
      grid: {
        left: "3%",
        right: "2%",
        top: "25%",
        bottom: "0%",
        containLabel: true,
      },
      // 툴팁 설정
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "cross" },
        confine: true,
        formatter: (params: TooltipParams) => {
          if (!Array.isArray(params)) return "";
          const time = dayjs(params[0].axisValue).format("HH:mm:ss");
          const items = params.slice(0, MAX_TOOLTIP_ITEMS);
          const remain = params.length - items.length;

          return `
            <div style="font-weight:600;margin:6px 0">${time}</div>
            ${items
              .map(
                (p) => `
              <div style="font-size:12px">
                <span style="display:inline-block;width:10px;height:10px;background:${p.color};margin-right:6px"></span>
                ${p.seriesName}: <b>${
                  Array.isArray(p.value) ? p.value[1] : p.value
                }</b>
              </div>`
              )
              .join("")}
            ${
              remain > 0
                ? `<div style="font-size:11px;color:#999">+${remain} more</div>`
                : ""
            }
          `;
        },
      },
      // x축 설정
      xAxis: {
        type: "time",
        boundaryGap: false,
      },
      // y축 설정
      yAxis: { type: "value" },
      // 시리즈 설정 : 초기에는 비워둠(데이터가 들어오면 동적으로 추가)
      series: [],
      dataZoom: [{ type: "inside" }],
      // 범례 설정 : 스크롤 가능하도록 설정
      legend: isLegendVisible
        ? {
            top: 40,
            type: "scroll",
            width: "90%",
            textStyle: { fontSize: 11 },
          }
        : undefined,
    }),
    []
  );

  useEffect(() => {
    const chart = chartRef.current?.getEchartsInstance();
    if (!chart) return;
    if (!dataList.length || !dataList[0]?.data?.length) return;

    const series = dataList.map(({ name, data }) => {
      const processed =
        data.length > MAX_RENDER_POINTS
          ? downsample(data, MAX_RENDER_POINTS)
          : data;
      return {
        name,
        type: "line",
        data: processed.map((d) => [d.timestamp, d.value]),
        symbol: "none",
        connectNulls: true,
        animation: false,
      };
    });

    chart.setOption(
      {
        ...baseOption, // xAxis, yAxis 포함
        legend: isLegendVisible
          ? {
              ...baseOption.legend,
              selected: legendSelected,
            }
          : undefined,
        series,
      },
      { notMerge: false, lazyUpdate: true, silent: true }
    );

    if (isZoomedRef.current) return;

    const base = dataList[0].data;
    const visible = base.slice(-DISPLAY_COUNT);
    if (isZoomedRef.current === false) {
      chart.dispatchAction({
        type: "dataZoom",
        dataZoomIndex: 0,
        startValue: visible[0].timestamp,
        endValue: visible[visible.length - 1].timestamp,
      });
    }
  }, [dataList]);

  /** 디바이스 변경 시 범례 동기화 */
  useEffect(() => {
    if (!dataList.length) return;
    setLegendSelected(Object.fromEntries(dataList.map((d) => [d.name, true])));
  }, [deviceId]);

  return (
    <Wrapper>
      <LegendControl>
        <button title="팬 & 줌 초기화" onClick={resetPanZoom}>
          뷰 초기화
        </button>
        {isLegendVisible && (
          <button onClick={toggleAll}>
            전체{" "}
            {Object.values(legendSelected).every(Boolean) ? "해제" : "선택"}
          </button>
        )}
      </LegendControl>

      <React.Suspense fallback={<Loading />}>
        <ReactECharts
          key={deviceId}
          ref={chartRef}
          echarts={echarts}
          option={baseOption}
          onEvents={onEvents}
          notMerge={false}
          lazyUpdate={true}
          style={{
            width: "100%",
            height: "calc(100% - 3.7rem)",
            maxHeight: "calc(100% - 3.7rem)",
          }}
        />
      </React.Suspense>

      {isLoading ? <Loading /> : isError ? <p>{errorMessage}</p> : null}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;
  > p {
    white-space: pre-wrap;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 1.4rem;
    font-weight: 500;
    color: #999;
    text-align: center;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const LegendControl = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  z-index: 10;
  gap: 10px;
  display: flex;
  align-items: center;

  button {
    font-size: 11px;
    padding: 4px 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    background: #fff;
    cursor: pointer;
  }
`;
