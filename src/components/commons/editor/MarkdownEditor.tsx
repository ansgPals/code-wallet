import { useRef, useState } from "react";

import styled from "@emotion/styled";

import Toolbar from "@/components/commons/editor/Toolbar";
import Viewer from "@/components/commons/editor/Viewer";
import Writer from "@/components/commons/editor/Writer";

interface MarkdownEditorProps {
  initialValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  height?: string;
  className?: string;
}

export default function MarkdownEditor({
  initialValue = "",
  onChange,
  placeholder = "Write your markdown here...",
  height = "40rem",
  className,
}: MarkdownEditorProps) {
  const [value, setValue] = useState(initialValue);
  const [activeTab, setActiveTab] = useState<"write" | "preview">("write");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleChange = (newValue: string) => {
    setValue(newValue);
    onChange?.(newValue);
  };

  const handleTabChange = (tab: "write" | "preview") => {
    setActiveTab(tab);
  };

  const insertMarkdown = (
    before: string,
    after: string = "",
    placeholder: string = ""
  ) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    const textToInsert = selectedText || placeholder;

    const newValue =
      value.substring(0, start) +
      before +
      textToInsert +
      after +
      value.substring(end);
    setValue(newValue);
    onChange?.(newValue);

    // 커서 위치 설정
    setTimeout(() => {
      const newCursorPos = start + before.length + textToInsert.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
      textarea.focus();
    }, 0);
  };

  return (
    <Container className={className} height={height}>
      <Tabs>
        <Tab
          active={activeTab === "write"}
          onClick={() => handleTabChange("write")}
        >
          Write
        </Tab>
        <Tab
          active={activeTab === "preview"}
          onClick={() => handleTabChange("preview")}
        >
          Preview
        </Tab>
      </Tabs>
      {activeTab === "write" && <Toolbar onInsertMarkdown={insertMarkdown} />}

      <Content>
        {activeTab === "write" ? (
          <Writer
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
          />
        ) : (
          <Viewer content={value} />
        )}
      </Content>
    </Container>
  );
}

const Container = styled.div<{ height: string }>`
  width: 100%;
  height: ${({ height }) => height};
  border: 0.1rem solid ${(props) => props.theme.colors.neutrals100};
  border-radius: 0.6rem;
  background: ${(props) => props.theme.colors.white};
  display: flex;
  flex-direction: column;
`;

const Tabs = styled.div`
  display: flex;
  border-bottom: 0.1rem solid ${(props) => props.theme.colors.neutrals100};
  background-color: ${(props) => props.theme.colors.white};
`;

const Tab = styled.button<{ active: boolean }>`
  background: none;
  border: none;
  padding: 1.2rem 1.6rem;
  cursor: pointer;
  font-size: 1.4rem;
  font-weight: ${(props) => (props.active ? "600" : "400")};
  color: ${(props) =>
    props.active ? props.theme.colors.black : props.theme.colors.neutrals500};
  border-bottom: ${(props) =>
    props.active
      ? "0.2rem solid " + props.theme.colors.primary500
      : "0.2rem solid transparent"};
  transition: all 0.2s;

  &:hover {
    color: ${(props) => props.theme.colors.black};
  }

  &:focus {
    outline: none;
  }
`;

const Content = styled.div`
  flex: 1;
  overflow: hidden;
`;
