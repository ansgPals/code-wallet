import styled from "@emotion/styled";

import { useOutsideClick } from "@/hooks";
import { columnBoxStyles } from "@/styles/modules";

interface HeaderModalProps {
  children: React.ReactNode;
  handleToggle: () => void;
  isOpen: boolean;
}
export default function HeaderModal(props: HeaderModalProps) {
  const { children, handleToggle, isOpen } = props;
  const modalRef = useOutsideClick<HTMLDivElement>(handleToggle, isOpen);

  return <StyledHeaderModal ref={modalRef}>{children}</StyledHeaderModal>;
}

const StyledHeaderModal = styled.div`
  ${columnBoxStyles};
  position: absolute;
  background-color: ${(props) => props.theme.colors.white};
  border-radius: 0.8rem;
  box-shadow: 0 0.2rem 0.8rem rgba(0, 0, 0, 0.301);
  border: 0.1rem solid ${(props) => props.theme.colors.neutrals200};
  z-index: 100;
  right: 1rem;
  top: 5.6rem;
  width: fit-content;
  padding: 1.6rem !important;
  gap: 0.8rem;
`;
