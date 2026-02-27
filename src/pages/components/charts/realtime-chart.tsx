import RealtimeLineChart from "@/components/commons/charts/RealtimeLineChart";
import styled from "@emotion/styled";
import { StyledCommonWrapper } from "@/styles/commons";
import { useEffect, useState } from "react";

export default function RealtimeChartPage() {
  const [chartData, setChartData] = useState<
    { id: string; name: string; data: { timestamp: number; value: number }[] }[]
  >([]);

  useEffect(() => {
    const initialChartData = [
      {
        id: "1",
        name: "test",
        data: Array.from({ length: 120 }, (_, index) => ({
          timestamp: 1772166106740 + index * 1000,
          value: Math.floor(Math.random() * 100),
        })),
      },
      {
        id: "2",
        name: "test2",
        data: Array.from({ length: 120 }, (_, index) => ({
          timestamp: 1772166106740 + index * 1000,
          value: Math.floor(Math.random() * 100),
        })),
      },
    ];
    setChartData(initialChartData);
  }, []);

  return (
    <StyledMainPage>
      <RealtimeLineChart
        DISPLAY_COUNT={20}
        dataList={chartData}
        isLoading={false}
        isError={false}
      />
    </StyledMainPage>
  );
}
const StyledMainPage = styled(StyledCommonWrapper)`
  flex: 1;
  width: 100%;
  padding: 2rem;
`;
