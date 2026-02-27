import { EXTENSION_TO_MIME } from "@/constants/mime";
import DOMPurify from "dompurify";

export const getFileName = (src: string) => {
  const file = src.split("/").pop() || "";
  return file.replace(/\.(png|jpg|jpeg|gif|svg)$/i, "");
};

type DropzoneAccept = Record<string, string[]>;

// 확장자 => MIME 타입 변환 (dropzone 요구사항 + 보안)
export const convertAcceptToMimeTypes = (
  extensions: string[]
): DropzoneAccept => {
  const mimeTypes = extensions?.reduce<DropzoneAccept>((acc, ext) => {
    const lowerExt = ext.toLowerCase();
    const mime = EXTENSION_TO_MIME[lowerExt];

    if (!mime) {
      console.warn(`[dropzone] Unknown extension: ${ext}`);
      return acc;
    }

    if (!acc[mime]) {
      acc[mime] = [];
    }

    acc[mime].push(lowerExt);
    return acc;
  }, {});

  return mimeTypes;
};

export const highlightText = (text: string, query: string) => {
  if (!query.trim()) return DOMPurify.sanitize(text);

  // 정규식으로 대소문자 무시
  const regex = new RegExp(`(${query})`, "gi");
  const highlighted = text.replace(
    regex,
    "<strong class='search-highlight-text'>$1</strong>"
  );

  return DOMPurify.sanitize(highlighted);
};
