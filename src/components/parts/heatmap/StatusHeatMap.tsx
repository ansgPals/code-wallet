import styled from "@emotion/styled";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  buildChannelHeatmapOption,
  buildDeviceHeatmapOption,
} from "@/utils/heatmapOptions";
import { heatmapCalcGridLayout } from "@/utils/heatmap";
import Button from "@/components/commons/Button";
import type { HeatmapData } from "@/types/api/mvp1/channels";
import { IconInfoCircle } from "@/assets/icons";
import { columnBoxStyles, normalBoxStyles } from "@/styles/modules";
import { HEATMAP_DEVICE_STATUS_COLORS } from "@/constants/styleObj";
import Loading from "@/components/commons/Loading";
import { useTheme } from "@/hooks/useTheme";
import type { ECharts } from "@/libs/echarts";
import echarts from "@/libs/echarts";
import { ReactECharts } from "@/libs/echartsForReact";

const VIEW_TYPE = {
  CHANNELS: "channels",
  DEVICES: "devices",
} as const;

type ViewType = (typeof VIEW_TYPE)[keyof typeof VIEW_TYPE];

interface StatusHeatMapProps {
  channels: HeatmapData[];
  isLoading: boolean;
  onDeviceClick: (channelId: string, deviceId: string) => void;
}

export default function StatusHeatMap(props: StatusHeatMapProps) {
  const { channels, isLoading, onDeviceClick } = props;
  const [view, setView] = useState<ViewType>(VIEW_TYPE.CHANNELS);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const [selectedChannel, setSelectedChannel] = useState<HeatmapData | null>(
    channels[0] ?? null
  );
  const containerRef = useRef<HTMLDivElement | null>(null);
  const echartsRef = useRef<ECharts | null>(null);
  const customTheme = useTheme();
  const viewRef = useRef(view);

  const isReady = containerSize.width > 0 && containerSize.height > 0;
  const isChannelView = view === VIEW_TYPE.CHANNELS;
  const isDeviceView = view === VIEW_TYPE.DEVICES;

  const itemCount = isChannelView
    ? channels.length
    : (selectedChannel?.devices.length ?? 0);

  const layout = useMemo(
    () =>
      heatmapCalcGridLayout(
        containerSize.width,
        containerSize.height,
        itemCount
      ),
    [containerSize, itemCount]
  );

  const chartHeight = useMemo(
    () => containerSize.height || layout.rows * layout.cellSize + 24,
    [containerSize, layout]
  );

  const handleClickCell = (params: { data: { meta: HeatmapData } }) => {
    if (isChannelView) {
      setSelectedChannel(params.data.meta);
      setView(VIEW_TYPE.DEVICES);
      const chart = echartsRef.current;
      chart?.dispatchAction({ type: "hideTip" });
    }

    if (isDeviceView) {
      onDeviceClick(selectedChannel?.id ?? "", params.data.meta.id ?? "");
    }
  };

  const option = useMemo(() => {
    if (isChannelView) {
      return buildChannelHeatmapOption({
        channels,
        cols: layout.cols,
        rows: layout.rows,
        cellSize: layout.cellSize,
        themeColors: customTheme.colors,
      });
    }
    if (isDeviceView) {
      if (!selectedChannel) return null;
      return buildDeviceHeatmapOption({
        channel: selectedChannel,
        cols: layout.cols,
        rows: layout.rows,
        cellSize: layout.cellSize,
        themeColors: customTheme.colors,
      });
    }
  }, [view, selectedChannel, layout, channels, customTheme]);

  useEffect(() => {
    viewRef.current = view;
  }, [view]);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect?.width ?? 0;
      const height = entries[0]?.contentRect?.height ?? 0;
      setContainerSize({ width, height });
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <StyledStatusHeatMap>
      <HeatmapHeader>
        {isChannelView ? (
          <p>All Channels</p>
        ) : (
          <p>
            All Channels {">"} {selectedChannel?.name ?? "Unknown Channel"}
          </p>
        )}
        {isDeviceView && (
          <Button
            variant="outlined"
            color="primary"
            size="small"
            onClick={() => {
              setView(VIEW_TYPE.CHANNELS);
              setSelectedChannel(null);
            }}
          >
            Back
          </Button>
        )}
      </HeatmapHeader>
      <StyledHeatmapSection>
        <HeatmapCanvas ref={containerRef}>
          {channels.length > 0 && isReady ? (
            <React.Suspense fallback={<Loading />}>
              <ReactECharts
                onChartReady={(instance) => {
                  echartsRef.current = instance;
                }}
                echarts={echarts}
                option={option}
                style={{
                  height: chartHeight,
                  width: "100%",
                }}
                onEvents={{
                  click: handleClickCell,
                }}
              />
            </React.Suspense>
          ) : isLoading || !isReady ? (
            <Loading />
          ) : (
            <></>
          )}
        </HeatmapCanvas>
      </StyledHeatmapSection>
      <StyledHeatmapInfo>
        <IconInfoCircle size={20} />
        <ul>
          <li>
            <span className="color-green" />
            <p>
              채널이 정상적으로 연결되어 있으며, 모든 내부 디바이스 상태가
              <strong> OK / Disabled / Unknown</strong> 인 경우
            </p>
          </li>
          <li>
            <span className="color-orange" />
            <p>
              채널은 연결 상태이나, 내부 디바이스 중
              <strong> 하나 이상이 Warning 상태</strong>인 경우
            </p>
          </li>
          <li>
            <span className="color-red" />
            <p>
              채널 자체가 <strong>Error 상태</strong>이거나, 채널이 연결된
              상태에서 내부 디바이스 중<strong> 하나 이상이 Error 상태</strong>
              인 경우
            </p>
          </li>
          <li>
            <span className="color-gray" />
            <p>
              채널이 <strong>비활성화(Disabled)</strong>된 상태
            </p>
          </li>
          <li>
            <span className="color-black" />
            <p>
              채널이 <strong>연결되지 않음(Disconnected)</strong> 상태
            </p>
          </li>
        </ul>
      </StyledHeatmapInfo>
    </StyledStatusHeatMap>
  );
}
const StyledHeatmapInfo = styled.div`
  ${normalBoxStyles};
  align-items: flex-start;
  gap: 1rem;
  width: 100%;
  padding: 1rem;
  border: 1px solid ${(props) => props.theme.colors.neutrals200};
  border-radius: 0.6rem;
  background-color: ${(props) => props.theme.colors.neutrals50};
  margin-top: 1rem;
  > svg {
    stroke: ${(props) => props.theme.colors.neutrals900};
    stroke-width: 0.15rem;
  }
  ul {
    ${columnBoxStyles};
    row-gap: 0.5rem;
  }
  li {
    ${normalBoxStyles};
    align-items: flex-start !important;
    font-size: 1.1rem;
    color: ${(props) => props.theme.colors.neutrals700};
    display: flex;
    align-items: center;
    gap: 0.5rem;
    p > strong {
      font-weight: 600;
    }
    > span {
      width: 1.2rem;
      min-width: 1.2rem;
      height: 1.2rem;
      border-radius: 0.3rem;
      display: block;
      margin-top: 0.2rem;
    }
  }
  .color-green {
    background-color: ${(props) =>
      props.theme.colors[
        HEATMAP_DEVICE_STATUS_COLORS.OK as keyof typeof props.theme.colors
      ]};
  }
  .color-orange {
    background-color: ${(props) =>
      props.theme.colors[
        HEATMAP_DEVICE_STATUS_COLORS.WARNING as keyof typeof props.theme.colors
      ]};
  }
  .color-red {
    background-color: ${(props) =>
      props.theme.colors[
        HEATMAP_DEVICE_STATUS_COLORS.ERROR as keyof typeof props.theme.colors
      ]};
  }
  .color-gray {
    background-color: ${(props) =>
      props.theme.colors[
        HEATMAP_DEVICE_STATUS_COLORS.DISABLED as keyof typeof props.theme.colors
      ]};
  }
  .color-black {
    background-color: ${(props) =>
      props.theme.colors[
        HEATMAP_DEVICE_STATUS_COLORS.UNKNOWN as keyof typeof props.theme.colors
      ]};
  }
`;
const StyledHeatmapSection = styled.div`
  width: 100%;
  flex: 1;
  min-height: 0;
  margin: 1rem 0 0 0;
`;
const StyledStatusHeatMap = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;
`;

const HeatmapHeader = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1.3rem;
  color: ${(props) => props.theme.colors.neutrals700};
  > button {
    padding: 0.4rem 0.8rem;
    border: 1px solid ${(props) => props.theme.colors.neutrals200};
    background: #fff;
    border-radius: 0.6rem;
    cursor: pointer;
  }
  > p {
    font-size: 1.3rem;
    color: ${(props) => props.theme.colors.neutrals700};
    font-weight: 600;

    width: fit-content;
    max-width: 100%;
    border: 1px solid ${(props) => props.theme.colors.neutrals200};
    border-radius: 0.6rem;
    padding: 0.4rem 0.8rem;
  }
`;

const HeatmapCanvas = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
`;
