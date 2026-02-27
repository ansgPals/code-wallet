import { useEffect } from "react";

import styled from "@emotion/styled";

import { IconX } from "@/assets/icons";
import Portal from "@/components/commons/Portal";
import { normalBoxStyles } from "@/styles/modules";
import { type ModalProps } from "@/types";

export default function Modal(props: ModalProps) {
  const { children, onClose, isOpen, bottomChildren, title } = props;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <Portal>
      <StyledModalBg
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
            document.body.style.overflow = "auto";
          }
        }}
        role="dialog"
        aria-modal="true"
      >
        <StyledModalWrapper onClick={(e) => e.stopPropagation()}>
          <header>
            {title && <h3>{title}</h3>}
            <button
              onClick={() => {
                onClose();
                document.body.style.overflow = "auto";
              }}
            >
              <IconX size={20} />
            </button>
          </header>
          <StyledModalContent>{children}</StyledModalContent>
          {bottomChildren && <StyledBottom>{bottomChildren}</StyledBottom>}
        </StyledModalWrapper>
      </StyledModalBg>
    </Portal>
  );
}

const StyledModalContent = styled.div`
  max-width: calc(100vw - 25rem);
  max-height: calc(100vh - 25rem);
  overflow-y: auto;
  padding: 0 1.6rem 0 2rem;
  margin: 1rem 0.4rem 0 0;
  scrollbar-gutter: stable;
  min-height: 15rem;
`;
const StyledBottom = styled.div`
  ${normalBoxStyles};
  justify-content: flex-end;
  padding: 2rem 2rem 0 2rem;
`;
const StyledModalBg = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.3);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 300;
`;

const StyledModalWrapper = styled.div`
  background-color: ${(props) => props.theme.colors.white};
  border-radius: 0.8rem;
  padding: 0 0 2rem 0;
  position: relative;

  border: 0.1rem solid ${(props) => props.theme.colors.neutrals300};
  > header {
    ${normalBoxStyles};
    padding: 1rem 2rem;
    height: 4.2rem;
    position: relative;
    display: flex;
    border-bottom: 0.1rem solid ${(props) => props.theme.colors.neutrals300};
    > button {
      position: absolute;
      border: unset;
      background-color: unset;
      font-size: 1.25rem;
      padding: 1rem 1rem;
      right: 1rem;
      top: 0rem;
      cursor: pointer;

      > svg {
        stroke: ${({ theme }) => theme.colors.neutrals600};
      }
    }
    > h3 {
      font-size: 1.4rem;
      font-weight: 700;
      line-height: 1.5;
      color: ${(props) => props.theme.colors.neutrals950};
    }
  }
`;
