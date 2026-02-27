import { createPortal } from "react-dom";
import type { ReactNode } from "react";

interface PortalProps {
  children: ReactNode;
  container?: HTMLElement;
}

export default function Portal({
  children,
  container = document.body,
}: PortalProps) {
  return createPortal(children, container);
}
