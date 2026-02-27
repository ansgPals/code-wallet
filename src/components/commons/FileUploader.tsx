import { useCallback, useMemo, useState } from "react";
import { useDropzone, type FileRejection } from "react-dropzone";
import styled from "@emotion/styled";
import {
  centerBoxStyles,
  columnBoxStyles,
  ellipsisStyles,
  normalBoxStyles,
} from "@/styles/modules";
import { IconMYFileIcon } from "@/assets/icons/custom";

import Button from "@/components/commons/Button";
import { useAlert } from "@/hooks";
import { convertAcceptToMimeTypes } from "@/utils";
import { IconFile, IconTrash } from "@/assets/icons";

interface FileUploaderProps {
  onFileChange: (files: File[]) => void;
  accept: string[];
  multiple?: boolean;
  maxMB?: number;
  disabled?: boolean;
  className?: string;
}

export default function FileUploader(props: FileUploaderProps) {
  const {
    onFileChange,
    accept,
    multiple = false,
    maxMB = 0,
    disabled = false,
    className,
  } = props;

  const [files, setFiles] = useState<File[]>([]);
  const maxSize = maxMB ? maxMB * 1024 * 1024 : undefined;
  const { error: alertError } = useAlert();

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0];
        if (rejection.errors[0]?.code === "file-too-large") {
          alertError(
            "File too large",
            `파일 크기가 너무 큽니다. 최대 크기: ${maxSize ? `${(maxSize / 1024 / 1024).toFixed(2)}MB` : "제한 없음"}`
          );
        } else if (rejection.errors[0]?.code === "file-invalid-type") {
          alertError("File invalid type", "지원하지 않는 파일 형식입니다.");
        } else {
          alertError("File upload failed", "파일 업로드에 실패했습니다.");
        }
        return;
      }

      const newFiles = multiple ? [...files, ...acceptedFiles] : acceptedFiles;
      setFiles(newFiles);
      onFileChange?.(newFiles);
    },
    [files, multiple, maxSize, onFileChange]
  );
  const acceptMime = useMemo(() => convertAcceptToMimeTypes(accept), [accept]);
  const {
    getRootProps,
    getInputProps,
    isDragActive: isDragging,
  } = useDropzone({
    onDrop,
    accept: acceptMime,
    multiple,
    maxSize,
    disabled,
  });

  const removeFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
    onFileChange?.(newFiles);
  };

  const getAcceptFileTypes = () => {
    if (!accept) return "";
    if (typeof accept === "string") {
      return accept + ",";
    } else if (Array.isArray(accept)) {
      // 마지막 item 앞에는 and 추가
      const lastItem = accept[accept.length - 1] || "";
      const otherItems = accept.slice(0, -1).join(", ");
      return accept.length > 1
        ? `${otherItems} and ${lastItem}, `
        : `${lastItem}, `;
    }
  };

  const getFileExtension = (fileName: string) => {
    return fileName.split(".").pop()?.toUpperCase() || "etc.";
  };

  return (
    <StyledFileUploader isMultiple={multiple} className={className}>
      <StyledDropzone
        {...getRootProps()}
        $disabled={disabled}
        $isDragging={isDragging}
      >
        <input {...getInputProps()} />
        <IconMYFileIcon width="7.2rem" height="7.2rem" />
        <StyledText>
          <p>Drag & Drop or Choose File to Upload</p>
          <p>
            {getAcceptFileTypes()}up to{" "}
            {maxSize ? `${(maxSize / 1024 / 1024).toFixed(2)}MB` : "unlimited"}
          </p>
        </StyledText>
        <Button variant="outlined" size="medium" color="neutrals" type="button">
          Browse
        </Button>
      </StyledDropzone>

      {files.length > 0 && (
        <StyledFileList>
          {files.map((file, index) => (
            <StyledFileItem key={`${file.name}-${index}`} isMultiple={multiple}>
              <StyledPageIconWrapper>
                <p>{getFileExtension(file.name)}</p>
                <IconFile size={35} />
              </StyledPageIconWrapper>
              <StyledFileInfo>
                <p>{file.name}</p>
                <p>
                  <span>{(file.size / 1024 / 1024).toFixed(2)} MB</span>{" "}
                  <span>Completed</span>
                </p>
              </StyledFileInfo>
              <StyledRemoveButton
                type="button"
                onClick={() => removeFile(index)}
              >
                <IconTrash size={20} />
              </StyledRemoveButton>
            </StyledFileItem>
          ))}
        </StyledFileList>
      )}
    </StyledFileUploader>
  );
}

const StyledFileInfo = styled.div`
  ${columnBoxStyles};
  gap: 0.4rem;
  > p:first-of-type {
    font-size: 1.4rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.black};
    line-height: 1.5;
    width: 24.8rem;
    ${ellipsisStyles};
  }
  > p:last-of-type {
    ${normalBoxStyles};
    > span:first-of-type {
      font-size: 1.2rem;
      font-weight: 400;
      color: ${({ theme }) => theme.colors.neutrals700};
      line-height: 1.3;
      letter-spacing: -0.02rem;
      ${normalBoxStyles};
      &::after {
        content: "";
        display: inline-block;
        width: 0.27rem;
        height: 0.27rem;
        background-color: ${({ theme }) => theme.colors.neutrals400};
        border-radius: 50%;
        margin: 0.66rem;
      }
    }
    > span:last-of-type {
      color: ${({ theme }) => theme.colors.success500};
    }
  }
`;
const StyledPageIconWrapper = styled.div`
  position: relative;

  ${centerBoxStyles};
  justify-content: flex-end;

  > p {
    display: inline-block;
    position: absolute;
    text-align: center;
    width: max-content;
    top: 1.4rem;
    left: 0rem;
    font-size: 0.8rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.white};
    letter-spacing: -0.016rem;
    height: 1.28rem;
    line-height: 1.28rem;
    padding: 0 0.16rem;
    background-color: ${({ theme }) => theme.colors.success600};
    border-radius: 0.32rem;
  }
  > svg {
    stroke: ${({ theme }) => theme.colors.gray200};
    stroke-width: 0.1rem;
  }
`;
const StyledFileUploader = styled.div<{ isMultiple: boolean }>`
  display: flex;
  flex-direction: ${({ isMultiple }) => (isMultiple ? "row" : "column")};
  align-items: flex-start;
  width: 100%;
  height: 100%;
  gap: 1.6rem;
`;

const StyledDropzone = styled.div<{
  $isDragging: boolean;
  $disabled: boolean;
}>`
  ${columnBoxStyles};
  justify-content: flex-start;
  align-items: center;
  width: 44rem;
  min-width: 44rem;
  padding: 2.4rem;
  row-gap: 2rem;
  border-radius: 1.2rem;
  border: 0.1rem dashed
    ${({ theme, $isDragging }) =>
      $isDragging ? theme.colors.primary500 : theme.colors.neutrals400};
  background-color: ${({ theme, $isDragging }) =>
    $isDragging ? theme.colors.primary50 : theme.colors.white};
  > svg {
    > path:first-of-type {
      fill: ${({ theme, $isDragging }) =>
        $isDragging ? theme.colors.primary100 : theme.colors.primary50};
    }
  }
`;

const StyledText = styled.div`
  > p {
    width: 100%;
    text-align: center;
  }
  > p:first-of-type {
    font-size: 1.6rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.neutrals700};
    line-height: 1.5;
    margin: 0 0 0.4rem 0;
  }

  > p:last-of-type {
    font-size: 1.2rem;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.neutrals500};
    line-height: 1.4;
    letter-spacing: -0.02rem;
  }
`;

const StyledFileList = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const StyledFileItem = styled.div<{ isMultiple: boolean }>`
  position: relative;
  width: ${({ isMultiple }) => (isMultiple ? "fit-content" : "100%")};
  border-radius: 1rem;
  padding: 1.2rem 3.6rem 1.2rem 1.2rem;
  background-color: ${({ theme }) => theme.colors.white};
  border: 0.1rem solid ${({ theme }) => theme.colors.neutrals200};
  ${normalBoxStyles};
  column-gap: 1.2rem;
`;

const StyledRemoveButton = styled.button`
  position: absolute;
  top: 1.2rem;
  right: 1.2rem;

  ${centerBoxStyles};
  background-color: transparent;
  cursor: pointer;
  transition: all 0.2s;
  > svg {
    stroke-width: 0.15rem;
    stroke: ${({ theme }) => theme.colors.neutrals800};
  }
`;
