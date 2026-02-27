import { useEffect, useMemo, useState } from "react";

import styled from "@emotion/styled";

import { columnBoxStyles, normalBoxStyles } from "@/styles/modules";
import {
  type ToastProps,
  type ToastPosition,
  type ToastType,
  type ToastVariant,
} from "@/types";
import { useToastStore } from "@/store/toastStore";
import {
  IconCircleCheck,
  IconCircleCheckFilled,
  IconExclamationCircle,
  IconExclamationCircleFilled,
  IconX,
} from "@/assets/icons";

const MAX_VISIBLE_TOASTS = 4;

export function ToastContainer() {
  const { toasts, closeToast } = useToastStore();

  const groupedToasts = useMemo(() => {
    const groups: Record<ToastPosition, typeof toasts> = {
      "bottom-center": [],
      "top-right": [],
      "bottom-left": [],
      "bottom-right": [],
    };

    toasts.forEach((toast) => {
      const position = toast.position;
      groups[position].push(toast);
    });

    // 각 위치별로 최대 4개까지만 표시
    Object.keys(groups).forEach((position) => {
      const pos = position as ToastPosition;
      groups[pos] = groups[pos].slice(0, MAX_VISIBLE_TOASTS);
    });

    return groups;
  }, [toasts]);

  const renderToastsForPosition = (position: ToastPosition) => {
    const positionToasts = groupedToasts[position];
    if (positionToasts.length === 0) return null;

    return (
      <ToastGroup $position={position} key={position}>
        {positionToasts.map((toast) => (
          <Toast
            title={toast.title}
            key={toast.id}
            toast={toast}
            variant={toast.variant}
            onClose={closeToast}
            position={position}
          />
        ))}
      </ToastGroup>
    );
  };

  return (
    <>
      {renderToastsForPosition("bottom-left")}
      {renderToastsForPosition("bottom-center")}
      {renderToastsForPosition("bottom-right")}
      {renderToastsForPosition("top-right")}
    </>
  );
}

export function Toast(props: ToastProps) {
  const { toast, onClose, position, variant } = props;
  const [isVisible, setIsVisible] = useState(false);
  const TRANSITION_MS = 200;

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => onClose(toast.id), TRANSITION_MS);
  };

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (toast.closing) {
      setIsVisible(false);
    }
  }, [toast.closing]);

  const getIcon = () => {
    switch (toast.type) {
      case "success":
        return variant === "outlined" ? (
          <IconCircleCheck size={20} />
        ) : (
          <IconCircleCheckFilled className="filled-icon" size={20} />
        );
      default:
        return variant === "outlined" ? (
          <IconExclamationCircle size={20} />
        ) : (
          <IconExclamationCircleFilled className="filled-icon" size={20} />
        );
    }
  };
  return (
    <StyledToast
      isVisible={isVisible}
      $position={position}
      $variant={variant}
      $type={toast.type}
    >
      <IconWrapper $variant={variant} $type={toast.type}>
        {getIcon()}
      </IconWrapper>
      <StyledToastContent $variant={variant} $type={toast.type}>
        <h4>{toast.title}</h4>
        <p>{toast.message}</p>
      </StyledToastContent>

      <StyledCloseButton aria-label="Close notification" onClick={handleClose}>
        <StyledCloseIconWrapper $variant={variant} $type={toast.type}>
          <IconX size={20} />
        </StyledCloseIconWrapper>
      </StyledCloseButton>
    </StyledToast>
  );
}

const getPositionStyles = (position: ToastPosition) => {
  switch (position) {
    case "top-right":
      return {
        top: "8.8rem",
        right: "3.2rem",
        left: "auto",
      };
    case "bottom-left":
      return {
        bottom: "3.2rem",
        left: "3.2rem",
        right: "auto",
      };
    case "bottom-right":
      return {
        bottom: "3.2rem",
        right: "3.2rem",
        left: "auto",
      };
    case "bottom-center":
    default:
      return {
        bottom: "3.2rem",
        left: "50%",
        right: "auto",
        transform: "translateX(-50%)",
      };
  }
};

const ToastGroup = styled.div<{ $position: ToastPosition }>`
  position: fixed;
  display: flex;
  flex-direction: column;
  z-index: 400;
  pointer-events: none;
  ${({ $position }) => {
    const styles = getPositionStyles($position);
    return Object.entries(styles)
      .map(([key, value]) => `${key}: ${value};`)
      .join("\n");
  }}
  > div {
    margin-bottom: 0.8rem;
    &:last-child {
      margin-bottom: 0;
    }
  }
  > * {
    pointer-events: auto;
  }
`;

const StyledToast = styled.div<{
  isVisible: boolean;
  $position: ToastPosition;
  $variant: ToastVariant;
  $type: ToastType;
}>`
  ${normalBoxStyles};
  align-items: flex-start;
  position: relative;
  height: fit-content;
  padding: 0.6rem 1.6rem;
  width: 32rem;
  border-radius: 0.8rem;

  border: 1px solid
    ${({ theme, $type }) =>
      theme.colors[`${$type}Op03` as keyof typeof theme.colors]};

  background-color: ${({ theme, $variant, $type }) => {
    switch ($variant) {
      case "outlined":
        return theme.colors.white;
      case "filled":
        return theme.colors[`${$type}500` as keyof typeof theme.colors];
      case "standard":
        return theme.colors[`${$type}50` as keyof typeof theme.colors];
    }
  }};

  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
  opacity: ${({ isVisible }) => (isVisible ? 1 : 0)};
  transform: ${({ isVisible, $position }) => {
    if (isVisible) return "translate(0)";
    switch ($position) {
      case "bottom-left":
        return "translateX(-1.2rem)";
      case "bottom-right":
      case "top-right":
        return "translateX(1.2rem)";
      case "bottom-center":
      default:
        return "translateY(1.2rem)";
    }
  }};
`;

const IconWrapper = styled.div<{ $variant: ToastVariant; $type: ToastType }>`
  padding: 0.7rem 1.2rem 0.7rem 0;
  > svg {
    stroke: ${({ theme, $variant, $type }) => {
      switch ($variant) {
        case "filled":
          return theme.colors.white;
        default:
          return theme.colors[`${$type}600` as keyof typeof theme.colors];
      }
    }};
    &.filled-icon {
      stroke: unset;
      > path {
        fill: ${({ theme, $variant, $type }) => {
          switch ($variant) {
            case "filled":
              return theme.colors.white;
            default:
              return theme.colors[`${$type}600` as keyof typeof theme.colors];
          }
        }};
      }
    }
  }
`;

const StyledToastContent = styled.div<{
  $variant: ToastVariant;
  $type: ToastType;
}>`
  ${columnBoxStyles};
  padding: 0.8rem 0;
  row-gap: 0.4rem;
  width: 20.8rem;
  color: ${({ theme, $variant, $type }) => {
    switch ($variant) {
      case "outlined":
        return theme.colors.neutrals800;
      case "filled":
        return theme.colors.white;
      case "standard":
        return theme.colors[
          `${$type}${$type === "error" ? "500" : "900"}` as keyof typeof theme.colors
        ];
    }
  }};

  > h4 {
    font-size: 1.4rem;
    font-weight: 700;
    color: inherit;
    line-height: 1.5;
  }
  > p {
    font-size: 1.2rem;
    font-weight: 400;
    line-height: 1.4;
    color: inherit;
    letter-spacing: -0.02rem;
  }
`;

const StyledCloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1.6rem;
  border: unset;
  background-color: unset;
  cursor: pointer;
  padding: 0.4rem;
`;
const StyledCloseIconWrapper = styled.div<{
  $variant: ToastVariant;
  $type: ToastType;
}>`
  > svg {
    stroke: ${({ theme, $variant, $type }) => {
      switch ($variant) {
        case "filled":
          return theme.colors.white;
        default:
          return theme.colors[`${$type}600` as keyof typeof theme.colors];
      }
    }};
  }
`;
