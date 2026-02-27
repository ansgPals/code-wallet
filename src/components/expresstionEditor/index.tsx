import styled from "@emotion/styled";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";

import { $getRoot, $createParagraphNode } from "lexical";

import { normalBoxStyles } from "@/styles/modules";
import { useEffect, useState } from "react";
import TagNode from "@/components/expresstionEditor/tagNodeClass";
import { createNodesFromExpression } from "@/components/expresstionEditor/expresstionUtils";

import { TagHoverContext } from "@/components/expresstionEditor/tagHoverContext";
import ExpressionToolbar from "@/components/expresstionEditor/expressiontComponents/ExpressionToolbar";
import { ExpressionTagList } from "@/components/expresstionEditor/expressiontComponents/ExpressionTagList";
import ExpressionValidatorPlugin from "@/components/expresstionEditor/expressionPlugins/ExpressionValidatorPlugin";
import { ArrowControlPlugin } from "@/components/expresstionEditor/expressionPlugins/ArrowNavigationPlugin";
import TagDeletionPlugin from "@/components/expresstionEditor/expressionPlugins/TagDeletionPlugin";
import ZWSPGuardPlugin from "@/components/expresstionEditor/expressionPlugins/ZWSPGuardPlugin";

interface ExpressionEditorProps {
  initialValue?: string | undefined;
  onChange: (value: string) => void;
  onError: (isError: boolean) => void;
  errorMessage?: string;
  placeholder?: string;
}

export default function ExpressionEditor(props: ExpressionEditorProps) {
  const {
    initialValue,
    onChange,
    onError,
    errorMessage = "수식이 올바르지 않습니다.",
    placeholder = "수식을 입력하세요",
  } = props;

  const [hoveredTagId, setHoveredTagId] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const tagData = {
    items: [
      {
        id: "1",
        name: "test",
      },
      {
        id: "2",
        name: "test2",
      },
      {
        id: "3",
        name: "test3",
      },
      {
        id: "4",
        name: "test4",
      },
      {
        id: "5",
        name: "test5",
      },
    ],
    totalCount: 0,
    page: 1,
    size: 10,
  };

  const editorConfig = {
    namespace: "ExpressionEditor",
    nodes: [TagNode],
    onError(error: Error) {
      throw error;
    },
    editorState: () => {
      const root = $getRoot();
      root.clear();

      const p = $createParagraphNode();
      p.append(...createNodesFromExpression(initialValue ?? ""));
      root.append(p);
    },
  };

  const expressions = [
    { label: "+", value: "+" },
    { label: "-", value: "-" },
    { label: "*", value: "*" },
    { label: "/", value: "/" },
    { label: "%", value: "%" },
    { label: "(", value: "(" },
    { label: ")", value: ")" },
    // { label: "Min", value: "Min()" },
    // { label: "Max", value: "Max()" },
    // { label: "Avg", value: "Avg()" },
    // { label: "Sum", value: "Sum()" },
    // { label: "Round", value: "Round()" },
    // { label: "Floor", value: "Floor()" },
    // { label: "Ceil", value: "Ceil()" },
    // { label: "Abs", value: "Abs()" },
  ];

  useEffect(() => {
    if (!onError) return;
    onError(isError);
  }, [isError, onError]);

  return (
    <StyledExpressionEditor>
      <TagHoverContext.Provider value={{ hoveredTagId }}>
        <LexicalComposer
          key={initialValue ?? "empty"}
          initialConfig={editorConfig}
        >
          <ArrowControlPlugin />
          <ZWSPGuardPlugin />
          <AutoFocusPlugin />
          <TagDeletionPlugin />
          <HistoryPlugin />
          <ExpressionValidatorPlugin onChangeError={setIsError} />
          <StyledTop>
            <ExpressionTagList
              isLoading={false}
              tags={tagData}
              onHoverTag={setHoveredTagId}
              searchKeyword={""}
            />
          </StyledTop>
          <Styledbottom>
            <StyledEditorWrap isError={isError}>
              <RichTextPlugin
                contentEditable={<StyledEditor />}
                placeholder={
                  <StyledPlaceholder>{placeholder}</StyledPlaceholder>
                }
                ErrorBoundary={LexicalErrorBoundary}
              />
            </StyledEditorWrap>

            <ExpressionToolbar expression={expressions} onChange={onChange} />
            {
              <StyledErrorMessage>
                {isError ? errorMessage : ""}
              </StyledErrorMessage>
            }
          </Styledbottom>
        </LexicalComposer>
      </TagHoverContext.Provider>
    </StyledExpressionEditor>
  );
}

const StyledErrorMessage = styled.p`
  color: ${({ theme }) => theme.colors.error500};
  font-size: 1.4rem;
  font-weight: 400;
  line-height: 140%;
  letter-spacing: -0.02rem;
  position: absolute;
  top: 15.5rem;
  right: 0;
`;

const StyledExpressionEditor = styled.div`
  ${normalBoxStyles};
  gap: 12px;
  width: fit-content;
`;

const StyledTop = styled.div`
  display: flex;
  flex-direction: row;
  column-gap: 1rem;
  flex: 1;
  min-height: 0;
`;
const Styledbottom = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
`;

const StyledEditorWrap = styled.div<{ isError?: boolean }>`
  display: block;
  border: 0.1rem solid
    ${({ isError, theme }) =>
      isError ? theme.colors.error500 : theme.colors.neutrals400};
  border-radius: 0.6rem;
  padding: 1.2rem 1rem;
  width: 100%;
  max-width: 61.5rem;
  height: 10rem;

  overflow-y: auto;
  position: relative;
`;

const StyledEditor = styled(ContentEditable)`
  outline: none;
  font-size: 1.4rem;
  line-height: 1.5;

  // tag 노드 외의 일반 text
  span[data-lexical-text] {
    letter-spacing: 2px;
  }
`;

const StyledPlaceholder = styled.div`
  color: #9ca3af;
  pointer-events: none;

  position: absolute;
  top: 1.2rem;
  left: 1.2rem;
  font-size: 1.4rem;
  line-height: 1.5;
`;
