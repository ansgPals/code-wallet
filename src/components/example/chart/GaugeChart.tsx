import styled from "@emotion/styled";
import { Suspense } from "react";
import echarts from "@/libs/echarts";
import { ReactECharts } from "@/libs/echartsForReact";

import { useTheme } from "@/hooks/useTheme";

interface GaugeChartProps {
  height: number;
  data?: {
    value: number;
    max: number;
    name: string;
  };
  title?: string;
  isLoading?: boolean;
}

export default function GaugeChart(props: GaugeChartProps) {
  const { height, data, title, isLoading } = props;
  const customTheme = useTheme();

  const option = {
    series: [
      {
        name: data?.name || "데이터",
        type: "gauge",
        progress: {
          show: true,
          width: 18,
        },
        detail: {
          valueAnimation: true,
          formatter: "{value}%",
          fontSize: 16,
          color: customTheme.colors.neutrals700,
        },
        data: [
          {
            value: data?.value || 0,
            name: data?.name || "데이터",
          },
        ],
        axisLine: {
          lineStyle: {
            width: 18,
          },
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
      },
    ],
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
