// Pretendard 폰트 import
import PretendardBlack from "@/assets/fonts/Pretendard-Black.otf";
import PretendardBold from "@/assets/fonts/Pretendard-Bold.otf";
import PretendardExtraBold from "@/assets/fonts/Pretendard-ExtraBold.otf";
import PretendardExtraLight from "@/assets/fonts/Pretendard-ExtraLight.otf";
import PretendardLight from "@/assets/fonts/Pretendard-Light.otf";
import PretendardMedium from "@/assets/fonts/Pretendard-Medium.otf";
import PretendardRegular from "@/assets/fonts/Pretendard-Regular.otf";
import PretendardSemiBold from "@/assets/fonts/Pretendard-SemiBold.otf";
import PretendardThin from "@/assets/fonts/Pretendard-Thin.otf";

export const fontFaces = `
  @font-face {
    font-family: "Pretendard";
    src: url("${PretendardThin}") format("opentype");
    font-weight: 100;
    font-display: swap;
  }

  @font-face {
    font-family: "Pretendard";
    src: url("${PretendardExtraLight}") format("opentype");
    font-weight: 200;
    font-display: swap;
  }

  @font-face {
    font-family: "Pretendard";
    src: url("${PretendardLight}") format("opentype");
    font-weight: 300;
    font-display: swap;
  }

  @font-face {
    font-family: "Pretendard";
    src: url("${PretendardRegular}") format("opentype");
    font-weight: 400;
    font-display: swap;
  }

  @font-face {
    font-family: "Pretendard";
    src: url("${PretendardMedium}") format("opentype");
    font-weight: 500;
    font-display: swap;
  }

  @font-face {
    font-family: "Pretendard";
    src: url("${PretendardSemiBold}") format("opentype");
    font-weight: 600;
    font-display: swap;
  }

  @font-face {
    font-family: "Pretendard";
    src: url("${PretendardBold}") format("opentype");
    font-weight: 700;
    font-display: swap;
  }

  @font-face {
    font-family: "Pretendard";
    src: url("${PretendardExtraBold}") format("opentype");
    font-weight: 800;
    font-display: swap;
  }

  @font-face {
    font-family: "Pretendard";
    src: url("${PretendardBlack}") format("opentype");
    font-weight: 900;
    font-display: swap;
  }
`;
