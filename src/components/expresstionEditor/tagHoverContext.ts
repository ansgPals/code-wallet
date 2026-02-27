import type { TagHoverContextType } from "@/types";
import { createContext, useContext } from "react";

export const TagHoverContext = createContext<TagHoverContextType>({
  hoveredTagId: "",
});

export const useTagHover = () => useContext(TagHoverContext);
