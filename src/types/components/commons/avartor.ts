export interface AvartorProps {
  imgUrl?: string;
  name: string;
  size: AvartorSize;
  handleClick?: () => void;
}
export type AvartorSize = "small" | "medium" | "large";
