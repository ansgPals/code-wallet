import styled from "@emotion/styled";
import { Suspense } from "react";
import echarts from "@/libs/echarts";
import { ReactECharts } from "@/libs/echartsForReact";

import { useTheme } from "@/hooks/useTheme";

interface DonutChartProps {
  height: number;
  dataList?: Array<{
    name: string;
    value: number;
  }>;
  title?: string;
  isLoading?: boolean;
}

export default function DonutChart(props: DonutChartProps) {
  const { height, dataList, title, isLoading } = props;
  const customTheme = useTheme();

  const option = {
    tooltip: {
      trigger: "item",
      formatter: (params: { name: string; value: number; percent: number }) => {
        return `${params.name}: ${params.value}<br/>(${params.percent}%)`;
      },
      textStyle: {
        fontSize: 12,
        color: customTheme.colors.neutrals800,
        align: "center",
      },
      position: "top",
    },
    legend: {
      bottom: 10,
      left: "center",
      itemWidth: 15,
      itemHeight: 10,
      itemGap: 8,
      textStyle: {
        fontSize: 11,
        color: customTheme.colors.neutrals700,
      },
    },
    series: [
      {
        name: title || "Data",
        type: "pie",
        radius: ["40%", "70%"],
        center: ["50%", "40%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#fff",
          borderWidth: 2,
        },
        label: {
          show: false,
          formatter: "{b}\n{d}%",
          fontSize: 11,
          fontWeight: "bold",
          color: customTheme.colors.neutrals700,
        },
        emphasis: {
          disabled: true,
        },
        labelLine: {
          show: false,
        },
        data: dataList,
      },
    ],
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
