import { useState } from "react";

import styled from "@emotion/styled";

import type { AvartorProps, AvartorSize } from "@/types";
import errorImageSrc from "@/assets/illustrations/photo-error.png";

export default function Avartor(props: AvartorProps) {
  const { imgUrl, name, size, handleClick } = props;
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const getInitials = (name: string) => {
    if (!name) return "";

    // 한글인지 영문인지 판별
    const isKorean = /[가-힣]/.test(name);

    if (isKorean) {
      // 한글: 뒷 두 글자 (예: 정화영 > 화영)
      return name.slice(-2);
    } else {
      // 영문: 성과 이름의 첫 글자 (예: John Smith > JS)
      const words = name.trim().split(/\s+/);
      if (words.length >= 2) {
        return (words[0][0] + words[words.length - 1][0]).toUpperCase();
      } else if (words.length === 1) {
        // 이름이 하나만 있으면 첫 글자만
        return words[0][0].toUpperCase();
      }
    }

    return "";
  };

  const getBackgroundColor = (name: string) => {
    const colors = [
      "#FA7415",
      "#D946EF",
      "#8B5CF6",
      "#6366F1",
      "#EB4899",
      "#FBBC55",
      "#2561ED",
    ];

    // 이름을 기반으로 일관된 색상 선택
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }

    return colors[Math.abs(hash) % colors.length];
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };
  const onClickAvatar = () => {
    handleClick?.();
  };
  const showImage = imgUrl && !imageError;
  const showInitials = !imgUrl || imageError;

  return (
    <AvatarContainer
      hasClick={!!handleClick}
      onClick={onClickAvatar}
      size={size}
      backgroundColor={getBackgroundColor(name)}
    >
      {showImage && (
        <AvatarImage
          src={imgUrl}
          alt={name}
          onError={handleImageError}
          onLoad={handleImageLoad}
          loaded={imageLoaded}
        />
      )}
      {showInitials && (
        <AvatarInitials size={size}>
          {imgUrl && imageError ? (
            <ErrorImage src={errorImageSrc} alt="Error" />
          ) : (
            getInitials(name)
          )}
        </AvatarInitials>
      )}
    </AvatarContainer>
  );
}

const AvatarContainer = styled.div<{
  size: AvartorSize;
  backgroundColor: string;
  hasClick: boolean;
}>`
  width: ${({ size }) =>
    size === "small" ? "3.8rem" : size === "medium" ? "6rem" : "11.6rem"};
  height: ${({ size }) =>
    size === "small" ? "3.8rem" : size === "medium" ? "6rem" : "11.6rem"};
  border-radius: 2rem;
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ backgroundColor }) => backgroundColor};
  box-shadow: 0 0.2rem 0.8rem rgba(0, 0, 0, 0.15);
  cursor: ${({ hasClick }) => (hasClick ? "pointer" : "default")};
`;

const AvatarImage = styled.img<{ loaded: boolean }>`
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: ${({ loaded }) => (loaded ? 1 : 0)};
  transition: opacity 0.3s ease;
`;

const AvatarInitials = styled.div<{ size: AvartorSize }>`
  color: white;
  font-weight: 700;
  font-size: ${({ size }) =>
    size === "small" ? "1.4rem" : size === "medium" ? "2.4rem" : "3.6rem"};
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ErrorImage = styled.img`
  width: 60%;
  height: 60%;
  object-fit: contain;
  filter: brightness(0) invert(1);
`;
