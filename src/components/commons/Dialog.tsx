import styled from "@emotion/styled";
import { useEffect, useState } from "react";
import Button from "@/components/commons/Button";
import {
  centerBoxStyles,
  centerColumnBoxStyles,
  spaceBetweenBoxStyles,
} from "@/styles/modules";

import type { Confirm } from "@/store/confirmStore";
import type { Alert } from "@/store/alertStore";
import type {
  DialogProps,
  ConfirmProps,
  AlertProps,
  DialogColor,
} from "@/types";
import { IconExclamationCircleFilled, IconX } from "@/assets/icons";

function Dialog(props: DialogProps) {
  const {
    title,
    message,
    color,
    onClose,
    cancelButtonText = "취소",
    confirmButtonText = "확인",

    isConfirm,
  } = props;

  const onConfirm = "onConfirm" in props ? props.onConfirm : undefined;
  const onCancel = "onCancel" in props ? props.onCancel : undefined;

  const [isShaking, setIsShaking] = useState(false);

  const handleShake = () => {
    setIsShaking(true);
    setTimeout(() => {
      setIsShaking(false);
    }, 400);
  };

  const handleBackgroundClick = () => {
    setIsShaking(true);
    handleShake();
  };

  const handleConfirm = () => {
    if (isConfirm && onConfirm) {
      onConfirm();
    } else {
      onClose();
    }
    document.body.style.overflow = "auto";
  };

  const handleCancel = () => {
    if (isConfirm && onCancel) {
      onCancel();
    } else {
      onClose();
    }
    document.body.style.overflow = "auto";
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    handleShake();
  }, []);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <StyledDialogWrapper
      onClick={handleBackgroundClick}
      role="dialog"
      aria-modal="true"
    >
      <StyledDialog onClick={(e) => e.stopPropagation()} isShaking={isShaking}>
        <StyledDialogHeader>
          <StyledDialogIconWrapper $color={color}>
            <IconExclamationCircleFilled size={32} />
          </StyledDialogIconWrapper>
          <button onClick={handleCancel}>
            <IconX size={20} />
          </button>
        </StyledDialogHeader>
        <h4>{title}</h4>
        <p>{message}</p>
        <StyledButtonWrapper>
          {isConfirm && (
            <Button
              className="confirm-cancel-button"
              onClick={handleCancel}
              width="15.1rem"
              size="medium"
              variant="outlined"
              color="neutrals"
            >
              {cancelButtonText}
            </Button>
          )}
          <Button
            onClick={handleConfirm}
            width="15.1rem"
            size="medium"
            variant="filled"
            color={color === "secondary" ? "neutrals" : color}
          >
            {confirmButtonText}
          </Button>
        </StyledButtonWrapper>
      </StyledDialog>
    </StyledDialogWrapper>
  );
}

export function Confirm(props: ConfirmProps) {
  const { confirm, onConfirm, onCancel } = props;
  const {
    title,
    message,
    color,
    cancleButtonText = "취소",
    confirmButtonText = "확인",
  } = confirm;

  return (
    <Dialog
      isConfirm={true}
      title={title}
      message={message}
      color={color}
      onClose={onCancel}
      onConfirm={onConfirm}
      onCancel={onCancel}
      cancelButtonText={cancleButtonText}
      confirmButtonText={confirmButtonText}
    />
  );
}

export function Alert(props: AlertProps) {
  const { alert, onClose } = props;
  const { title, message, color } = alert;

  return (
    <Dialog
      title={title}
      message={message}
      color={color}
      onClose={onClose}
      confirmButtonText="확인"
    />
  );
}

const StyledDialogHeader = styled.div`
  ${spaceBetweenBoxStyles};
  width: 100%;
  > button {
    ${centerBoxStyles};
    padding: 0.7rem;
    background-color: unset;
    border: unset;
    cursor: pointer;
    position: absolute;
    top: 0.8rem;
    right: 0.8rem;
  }
`;

const StyledDialogWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 400;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
  background-color: unset;
  width: 100vw;
  height: 100vh;
`;

const StyledDialog = styled.div<{ isShaking: boolean }>`
  ${centerColumnBoxStyles};
  position: relative;
  width: 35rem;
  background-color: ${({ theme }) => theme.colors.white};
  padding: 2rem;
  border-radius: 1.2rem;
  box-shadow: 3px 8px 11px 5px rgba(0, 0, 0, 0.08);
  animation: ${({ isShaking }) =>
    isShaking ? "gentleShake 0.4s ease-out" : "none"};

  @keyframes gentleShake {
    0%,
    100% {
      transform: translateY(0) scale(1);
    }
    25% {
      transform: translateY(-0.3rem) scale(0.99);
    }
    75% {
      transform: translateY(0.3rem) scale(0.99);
    }
  }

  > h4 {
    margin: 1.6rem 0 0.8rem;
    width: 100%;
    text-align: left;
    font-size: 2rem;
    font-weight: 500;
    line-height: 1.25;
    color: ${({ theme }) => theme.colors.black};
  }
  > p {
    margin: 0 0 2.4rem;
    width: 100%;
    text-align: left;
    font-size: 1.4rem;
    font-weight: 400;
    line-height: 1.4;
    letter-spacing: -0.02rem;
    color: ${({ theme }) => theme.colors.neutrals700};
    white-space: pre-line;
    word-break: break-word;
  }
  > button {
    float: right;
  }
`;

const StyledDialogIconWrapper = styled.div<{ $color: DialogColor }>`
  width: 5.2rem;
  height: 5.2rem;
  ${centerBoxStyles};
  background-color: ${({ theme, $color }) =>
    $color === "secondary"
      ? theme.colors.neutrals100
      : theme.colors[`${$color}50` as keyof typeof theme.colors]};
  border-radius: 50%;
  > svg {
    path {
      fill: ${({ theme, $color }) =>
        $color === "secondary"
          ? theme.colors.neutrals600
          : theme.colors[`${$color}500` as keyof typeof theme.colors]};
    }
  }
`;

const StyledButtonWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-end;
  gap: 0.8rem;
  > button.confirm-cancel-button {
    color: ${({ theme }) => theme.colors.neutrals700};
  }
`;
