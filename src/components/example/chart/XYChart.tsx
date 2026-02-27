import styled from "@emotion/styled";
import dayjs from "dayjs";
import { Suspense } from "react";
import echarts from "@/libs/echarts";
import { ReactECharts } from "@/libs/echartsForReact";

import { useTheme } from "@/hooks/useTheme";
interface TimeBarChartProps {
  height: number;
  dataList: {
    data: {
      timestamp: number;
      [key: string]: number;
    }[];
    field: string;
    endpoint: string;
  }[];
  type: "line" | "bar";
  title?: string;
  isLoading?: boolean;
}

export default function XYChart(props: TimeBarChartProps) {
  const { height, dataList, type, title, isLoading } = props;
  const customTheme = useTheme();

  const series = dataList
    ? dataList?.map((item) => ({
        data: item?.data?.map((data) => [
          data.timestamp,
          data[item.field as keyof typeof data],
        ]),
        name: `${(item.endpoint ?? "")?.split("/").pop()?.toUpperCase()} - ${item.field}`,
        type: type,
      }))
    : [];

  const option = {
    tooltip: {},
    xAxis: {
      type: "time",
      boundaryGap: false,
      axisLabel: {
        formatter: (value: number) => dayjs(value).format("HH:mm"),
      },
    },
    yAxis: {
      type: "value",
    },
    series: series,
    grid: {
      left: 10,
      right: 10,
      top: 10,
      bottom: 40,
      containLabel: true,
    },
    legend: {
      data: series?.map((item) => item.name),
      bottom: 5,
      left: "center",
      itemWidth: 15,
      itemHeight: 15,
      itemGap: 10,
      textStyle: {
        fontSize: 12,
        color: customTheme.colors.neutrals700,
      },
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
            height: `${title ? (height ?? 0) - 50 : height}px`,
          }}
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
`;

const StyledChartTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  height: 5rem;
  color: ${(props) => props.theme.colors.neutrals700};
`;
