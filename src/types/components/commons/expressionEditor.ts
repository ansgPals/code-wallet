export type TagHoverContextType = {
  hoveredTagId: string | null;
};
export type SerializedTagNode = {
  type: "tag";
  id: string;
  label: string;
  version: 1;
};
