import { css, keyframes } from "@emotion/react";

const shimmerEffect = keyframes`
  0% {
    background-color: #e0e0e0;
  }
  50% {
    background-color: #f0f0f0;
  }
  100% {
    background-color: #e0e0e0;
  }
`;

export const skeletonAnimation = css`
  animation: ${shimmerEffect} 1.25s infinite;
`;
const fadeInUp = keyframes`
  0% {
    transform: translateY(5rem); 
    opacity: 0;
  }

  100% {
    transform: translateY(0);
    opacity: 1;
  }
`;

export const fadeInUpAnimation = css`
  animation: ${fadeInUp} 0.3s ease-out forwards;
`;

const slideUp = keyframes`
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }

`;
export const slideUpAnimation = css`
  animation: ${slideUp} 0.3s cubic-bezier(0.4, 0, 0.2, 1);
`;

const dash = keyframes`
  0% {
    stroke-dashoffset: 20;
  }
  100% {
    stroke-dashoffset: 0;
  }
`;

export const dashAnimation = css`
  stroke-dasharray: 8 4;
  animation: ${dash} 1s linear infinite;
`;
