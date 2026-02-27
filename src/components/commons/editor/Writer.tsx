import React, { forwardRef } from "react";

import styled from "@emotion/styled";

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const Writer = forwardRef<HTMLTextAreaElement, EditorProps>(
  (
    { value, onChange, placeholder = "Write your markdown here...", className },
    ref
  ) => {
    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange(e.target.value);
    };

    return (
      <EditorContainer className={className}>
        <Textarea
          ref={ref}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
        />
      </EditorContainer>
    );
  }
);

Writer.displayName = "Writer";

export default Writer;

const EditorContainer = styled.div`
  width: 100%;
  height: 100%;
  border: 0.1rem solid ${(props) => props.theme.colors.neutrals100};
  border-radius: 0.6rem;
  overflow: hidden;
`;

const Textarea = styled.textarea`
  width: 100%;
  height: 100%;
  border: none;
  outline: none;
  padding: 1.6rem;
  font-size: 1.4rem;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  line-height: 1.6;
  resize: none;
  background: ${(props) => props.theme.colors.white};
  color: ${(props) => props.theme.colors.black};

  &::placeholder {
    color: ${(props) => props.theme.colors.neutrals500};
  }

  &:focus {
    outline: none;
  }
`;
