import styled from "@emotion/styled";
import { Suspense } from "react";
import echarts from "@/libs/echarts";
import { ReactECharts } from "@/libs/echartsForReact";

import { useTheme } from "@/hooks/useTheme";

interface PieChartProps {
  dataList?: Array<{
    name: string;
    value: number;
    color?: string;
  }>;
  title?: string;
  isLoading?: boolean;
  isEmpty?: boolean;
}

export default function PieChart(props: PieChartProps) {
  const { dataList, title, isLoading, isEmpty } = props;
  const customTheme = useTheme();

  const seriesData =
    dataList?.map((item) => ({
      ...item,
      ...(item.color ? { itemStyle: { color: item.color } } : {}),
    })) || [];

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
      orient: "vertical",
      verticalAlign: "middle",
      top: "center",
      left: "right",
      itemWidth: 15,
      itemHeight: 10,
      itemGap: 8,
      formatter: (name: string) => {
        return `${name}: ${seriesData.find((item) => item.name === name)?.value}`;
      },
      textStyle: {
        fontSize: 11,
        color: customTheme.colors.neutrals700,
      },
    },
    grid: {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      containLabel: true,
    },
    series: [
      {
        name: title || "Data",
        type: "pie",
        radius: ["30%", "70%"],
        center: ["50%", "35%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#fff",
          borderWidth: 2,
          shadowColor: "rgba(60, 64, 67, 0.3)",
          shadowBlur: 5,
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
        data: seriesData,
      },
    ],

    textStyle: {
      color: customTheme.colors.neutrals700,
      fontSize: 14,
    },
  };

  return (
    <StyledChartWrapper>
      {title && <StyledChartTitle>{title}</StyledChartTitle>}

      {isEmpty ? (
        <StyledEmpty>
          <p>
            디바이스가 없습니다. <br />
            디바이스를 등록해주세요.
          </p>
        </StyledEmpty>
      ) : (
        <Suspense fallback={null}>
          <ReactECharts
            echarts={echarts}
            option={option}
            style={{
              width: "100%",
              height: "100%",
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
      )}
    </StyledChartWrapper>
  );
}

const StyledChartWrapper = styled.div`
  height: 100%;
  width: 100%;
  position: relative;
`;

const StyledChartTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  height: 5rem;
  color: ${(props) => props.theme.colors.neutrals700};
`;

const StyledEmpty = styled.div`
  height: calc(100% - 3rem);
  margin: 1rem 0 0 0;
  background-color: ${(props) => props.theme.colors.neutrals50};
  border-radius: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: ${(props) => props.theme.colors.neutrals500};
  font-size: 1.4rem;
  row-gap: 1rem;
  p {
    font-size: 1.2rem;
    font-weight: 600;
    color: ${(props) => props.theme.colors.neutrals500};
  }
`;
