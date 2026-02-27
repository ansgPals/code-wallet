import styled from "@emotion/styled";
import { Suspense } from "react";
import echarts from "@/libs/echarts";
import { ReactECharts } from "@/libs/echartsForReact";

import { useTheme } from "@/hooks/useTheme";

interface LineChartProps {
  height: number;
  data?: {
    categories: string[];
    series: Array<{
      name: string;
      data: number[];
    }>;
  };
  title?: string;
  isLoading?: boolean;
}

export default function LineChart(props: LineChartProps) {
  const { height, data, title, isLoading } = props;
  const customTheme = useTheme();

  const option = {
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: data?.series.map((s) => s.name) || [],
      bottom: 10,
      textStyle: {
        fontSize: 12,
        color: customTheme.colors.neutrals700,
      },
    },
    xAxis: {
      type: "category",
      data: data?.categories || [],
      axisLabel: {
        color: customTheme.colors.neutrals600,
        fontSize: 11,
      },
    },
    yAxis: {
      type: "value",
      axisLabel: {
        color: customTheme.colors.neutrals600,
        fontSize: 11,
      },
    },
    series:
      data?.series.map((s) => ({
        name: s.name,
        type: "line",
        data: s.data,
        smooth: true,
        symbol: "circle",
        symbolSize: 6,
        lineStyle: {
          width: 2,
        },
      })) || [],
    grid: {
      left: 20,
      right: 20,
      top: 20,
      bottom: 60,
      containLabel: true,
    },
    textStyle: {
      color: customTheme.colors.neutrals700,
      fontSize: 14,
    },
  };

  return (
    <StyledChartWrapper height={`${height}px`}>
      {title && <StyledChartTitle>{title}</StyledChartTitle>}

      <Suspense fallback={null}>
        <ReactECharts
          echarts={echarts}
          option={option}
          style={{
            width: "100%",
            height: `${title ? height - 50 : height}px`,
          }}
          notMerge={true}
          lazyUpdate={true}
          opts={{ renderer: "canvas", width: "auto", height: "auto" }}
          showLoading={isLoading}
          loadingOption={{
            text: "로딩 중...",
            color: "#4c90ee",
            textColor: "#000",
            maskColor: "rgba(255, 255, 255, 0.8)",
          }}
        />
      </Suspense>
    </StyledChartWrapper>
  );
}

const StyledChartWrapper = styled.div<{ height: string }>`
  height: ${({ height }) => height};
  width: 100%;
  background-color: ${(props) => props.theme.colors.white};
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const StyledChartTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  height: 50px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  color: ${(props) => props.theme.colors.neutrals700};
  border-bottom: 1px solid ${(props) => props.theme.colors.neutrals200};
`;
