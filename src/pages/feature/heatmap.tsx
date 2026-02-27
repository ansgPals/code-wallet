import StatusHeatMap from "@/components/parts/heatmap/StatusHeatMap";
import { StyledCommonWrapper } from "@/styles/commons";
import styled from "@emotion/styled";
import { Suspense } from "react";

export default function HeatmapPage() {
  const heatmapData = {
    items: [
      {
        id: "1",
        name: "test",
        status: "CONNECTED",
        devices: [
          {
            id: "1",
            name: "test",
            status: "ERROR",
          },
          {
            id: "2",
            name: "test2",
            status: "WARNING",
          },
          {
            id: "3",
            name: "test3",
            status: "OK",
          },
        ],
      },
      {
        id: "2",
        name: "test2",
        status: "CONNECTED",
        devices: [
          {
            id: "1",
            name: "test",
            status: "OK",
          },
          {
            id: "2",
            name: "test2",
            status: "OK",
          },
        ],
      },
    ],
    totalCount: 0,
    page: 1,
    size: 10,
  };

  const handleDeviceClick = (channelId: string, deviceId: string) => {
    console.log(channelId, deviceId);
  };
  return (
    <StyledMainPage>
      <Suspense fallback={null}>
        <StatusHeatMap
          isLoading={false}
          channels={heatmapData?.items ?? []}
          onDeviceClick={handleDeviceClick}
        />
      </Suspense>
    </StyledMainPage>
  );
}
const StyledMainPage = styled(StyledCommonWrapper)`
  flex: 1;
  width: 100%;
  padding: 2rem;
`;
