import {
  $getSelection,
  $isRangeSelection,
  TextNode,
  $getRoot,
  $createTextNode,
} from "lexical";
import type { EditorState, LexicalNode } from "lexical";
import TagNode from "@/components/expresstionEditor/tagNodeClass";
import { ZWSP } from "@/constants";

// 태그 노드 등록
export function $createTagNode(id: string, label: string) {
  return new TagNode(id, label);
}

// 태그 삽입
export function insertTag(id: string, label: string) {
  const selection = $getSelection();
  if (!$isRangeSelection(selection)) return;
  const before = $createTextNode(ZWSP);
  const tag = $createTagNode(id, label);
  const after = $createTextNode(ZWSP);

  selection.insertNodes([before, tag, after]);
  after.selectEnd();
}

// 문자열 토큰화 (id + value 지원)
export function parseExpression(expression: string) {
  const result: Array<
    { type: "text"; label: string } | { type: "tag"; id: string; label: string }
  > = [];

  // id:label 패턴 지원 (예: [31:Temperature])
  const regex = /\[(\d+):([^\]]+)\]/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(expression))) {
    if (match.index > lastIndex) {
      result.push({
        type: "text",
        label: expression.slice(lastIndex, match.index),
      });
    }

    const id = match[1];
    const label = match[2];

    result.push({
      type: "tag",
      id,
      label,
    });

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < expression.length) {
    result.push({
      type: "text",
      label: expression.slice(lastIndex),
    });
  }

  return result;
}

// 토큰 → Lexical 노드
export function createNodesFromExpression(expression: string) {
  const tokens = parseExpression(expression);
  const nodes: LexicalNode[] = [];

  tokens.forEach((t) => {
    if (t.type === "text") {
      nodes.push($createTextNode(t.label));
    } else {
      // TagNode를 id + value 기반으로 등록
      // nodes.push($createTextNode(ZWSP));
      nodes.push($createTagNode(t.id, t.label));
    }
  });

  return nodes;
}

// 수식 삽입
export function insertExpression(expression: string) {
  const selection = $getSelection();
  if (!$isRangeSelection(selection)) return;

  // 그냥 텍스트 노드 삽입
  selection.insertNodes([$createTextNode(expression)]);
}

// 노드 => 문자열(백엔드 전송용)
export function expressionSerialize(editorState: EditorState): string {
  let result = "";

  editorState.read(() => {
    const root = $getRoot();

    const hasChildren = (
      node: LexicalNode
    ): node is LexicalNode & { getChildren: () => LexicalNode[] } =>
      typeof (node as { getChildren?: () => LexicalNode[] }).getChildren ===
      "function";

    const walk = (node: LexicalNode) => {
      // TagNode → [id]
      if (node instanceof TagNode) {
        result += `[${node.getId()}:${node.getLabel()}]`;
        return;
      }

      // TextNode → 텍스트 (ZWSP 제거)
      if (node instanceof TextNode) {
        const text = node.getTextContent().replaceAll(ZWSP, "");

        result += text;
      }

      //  자식 순회
      if (hasChildren(node)) {
        node.getChildren().forEach(walk);
      }
    };

    root.getChildren().forEach(walk);
  });
  // console.log("result:", result.replaceAll(ZWSP, "⟪ZWSP⟫"));
  // 공백 정리
  return result.replace(/\s+/g, " ").trim();
}
