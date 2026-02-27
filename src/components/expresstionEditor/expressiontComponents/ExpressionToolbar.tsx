import styled from "@emotion/styled";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  insertExpression,
  expressionSerialize,
} from "@/components/expresstionEditor/expresstionUtils";
import { useEffect } from "react";
import Button from "@/components/commons/Button";
import type { LabelValue } from "@/types";

export default function ExpressionToolbar({
  expression,
  onChange,
}: {
  expression: LabelValue[];
  onChange: (value: string) => void;
}) {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    if (!onChange) return;
    return editor.registerUpdateListener(({ editorState }) => {
      const value = expressionSerialize(editorState);
      onChange?.(value.replace(/\s+/g, ""));
    });
  }, [editor]);

  return (
    <ToolbarWrap>
      {expression.map((e) => (
        <StyledToolButton
          key={e.value}
          onClick={() => editor.update(() => insertExpression(e.value))}
        >
          {e.label}
        </StyledToolButton>
      ))}

      <Button
        variant="filled"
        size="tiny"
        color="primary"
        onClick={() => {
          const value = expressionSerialize(editor.getEditorState());
          console.log("value:", value.replace(/\s+/g, ""));
        }}
      >
        Serialize
      </Button>
    </ToolbarWrap>
  );
}
const ToolbarWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  max-width: 40rem;
  margin-top: 1rem;
`;

const StyledToolButton = styled.button`
  padding: 6px 10px;
  height: 3rem;
  width: fit-content;
  border-radius: 6px;
  border: 0.1rem solid ${({ theme }) => theme.colors.neutrals400};
  background: ${({ theme }) => theme.colors.white};
  cursor: pointer;
`;
