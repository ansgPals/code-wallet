import { useEffect, useState } from "react";

export const usePageWidth = () => {
  const [pageWidth, setPageWidth] = useState(window.innerWidth);

  useEffect(() => {
    let rafId: number | null = null;

    const handleResize = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setPageWidth(window.innerWidth);
        rafId = null;
      });
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return pageWidth;
};
