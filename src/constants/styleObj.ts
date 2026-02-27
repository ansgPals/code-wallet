import type { ChannelDisplayState } from "@/types/monitoring";
import type { DeviceStatusType } from "@/types/api/mvp1/channels";

export const BUTTON_PADDING_CONFIG = {
  huge: "1.7rem 2rem",
  extraLarge: "1.6rem 2rem",
  large: "1.4rem 2rem",
  medium: "1rem 1.6rem",
  small: "0.8rem 1rem",
  extraSmall: "0.6rem 1rem",
  tiny: "0.4rem 0.8rem",
};

export const BUTTON_FONTSIZE_CONFIG = {
  huge: "1.8rem",
  extraLarge: "1.8rem",
  large: "1.6rem",
  medium: "1.4rem",
  small: "1.4rem",
  extraSmall: "1.4rem",
  tiny: "1.2rem",
};

export const SWITCH_SIZE_CONFIG = {
  small: {
    width: "4.6rem",
    height: "2rem",
    padding: "0 0.8rem",
    thumbSize: "1.6rem",
    thumbOffset: "0.2rem",
    fontSize: "1rem",
  },
  medium: {
    width: "5.9rem",
    height: "3rem",
    padding: "0 0.9rem",
    thumbSize: "2.2rem",
    thumbOffset: "0.3rem",
    fontSize: "1.2rem",
  },
  large: {
    width: "7.86rem",
    height: "4rem",
    padding: "0 1rem",
    thumbSize: "2.93rem",
    thumbOffset: "0.4rem",
    fontSize: "1.6rem",
  },
} as const;

export const HEATMAP_DEVICE_STATUS_COLORS: Record<DeviceStatusType, string> = {
  OK: "primary500",
  WARNING: "warning500",
  ERROR: "error500",
  UNKNOWN: "neutrals500",
  DISABLED: "neutrals400",
};

export const HEATMAP_CHANNEL_DISPLAY_STATUS_COLORS: Record<
  ChannelDisplayState,
  string
> = {
  CONNECTED_OK: HEATMAP_DEVICE_STATUS_COLORS.OK,
  CONNECTED_WARNING: HEATMAP_DEVICE_STATUS_COLORS.WARNING,
  CONNECTED_ERROR: HEATMAP_DEVICE_STATUS_COLORS.ERROR,
  ERROR: HEATMAP_DEVICE_STATUS_COLORS.ERROR,
  DISABLED: HEATMAP_DEVICE_STATUS_COLORS.DISABLED,
  DISCONNECTED: HEATMAP_DEVICE_STATUS_COLORS.UNKNOWN,
};
