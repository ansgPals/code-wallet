import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styled from "@emotion/styled";
import Portal from "@/components/commons/Portal";

type TooltipPosition = "top" | "bottom";

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  position?: TooltipPosition;
  hasTooltip?: boolean;
}

export default function Tooltip({
  content,
  children,
  position = "top",
  hasTooltip = true,
}: TooltipProps) {
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);

  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    setAnchorRect(triggerRef.current.getBoundingClientRect());
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    updatePosition();

    const handleScroll = () => updatePosition();
    const handleResize = () => updatePosition();

    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen, updatePosition]);

  const portalNode = useMemo(() => {
    if (typeof document === "undefined") return null;
    return document.body;
  }, []);

  const anchorStyle = anchorRect
    ? {
        left: anchorRect.left + anchorRect.width / 2,
        top: position === "top" ? anchorRect.top : anchorRect.bottom,
      }
    : null;

  return (
    <TooltipWrapper
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <TooltipTrigger ref={triggerRef}>{children}</TooltipTrigger>
      {hasTooltip && isOpen && anchorStyle && portalNode && (
        <Portal container={portalNode}>
          <TooltipBubblePortal position={position} style={anchorStyle}>
            {content}
          </TooltipBubblePortal>
        </Portal>
      )}
    </TooltipWrapper>
  );
}

const TooltipWrapper = styled.span`
  display: inline-flex;
  align-items: center;
`;

const TooltipTrigger = styled.span`
  display: inline-flex;
  align-items: center;
`;

const TooltipBubblePortal = styled.span<{ position: TooltipPosition }>`
  position: fixed;
  z-index: 9999;
  white-space: nowrap;
  pointer-events: none;
  opacity: 1;
  transform: translate(-50%, 0);

  padding: 0.6rem 0.8rem;
  font-size: 1.2rem;
  border-radius: 0.6rem;
  color: ${(props) => props.theme.colors.white};
  background-color: rgba(0, 0, 0, 0.8);

  ${(props) =>
    props.position === "top"
      ? `
        transform: translate(-50%, calc(-100% - 0.6rem));
      `
      : `
        transform: translate(-50%, 0.6rem);
      `}
`;
