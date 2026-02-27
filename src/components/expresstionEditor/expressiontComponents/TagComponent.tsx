import styled from "@emotion/styled";
import { useTagHover } from "@/components/expresstionEditor/tagHoverContext";

export default function TagComponent({
  label,
  id,
}: {
  label: string;
  id: string;
}) {
  const { hoveredTagId } = useTagHover();
  return (
    <StyledTag className="tag" isHovered={hoveredTagId === id}>
      {label}
    </StyledTag>
  );
}

const StyledTag = styled.span<{ isHovered: boolean }>`
  color: ${({ theme, isHovered }) =>
    isHovered ? theme.colors.white : theme.colors.neutrals900};
  background-color: ${({ theme, isHovered }) =>
    isHovered ? theme.colors.primary600 : theme.colors.neutrals200};
  margin: 0.3rem 0.5rem;
  border-radius: 0.4rem;
  padding: 0.3rem 0.5rem;
  font-weight: 500;
  line-height: 200%;
`;
