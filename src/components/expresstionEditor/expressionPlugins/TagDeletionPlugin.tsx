import {
  $getSelection,
  $isRangeSelection,
  $isTextNode,
  COMMAND_PRIORITY_HIGH,
  KEY_BACKSPACE_COMMAND,
  KEY_DELETE_COMMAND,
  type LexicalNode,
} from "lexical";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect } from "react";
import { ZWSP } from "@/constants";

function isZWSP(node: LexicalNode | null): boolean {
  return $isTextNode(node) && node.getTextContent() === ZWSP;
}

function isTagNode(node: LexicalNode | null): boolean {
  return (
    !!node && typeof node.getType === "function" && node.getType() === "tag"
  );
}

function getVisibleOffset(raw: string, anchorOffset: number): number {
  let count = 0;
  for (let i = 0; i < anchorOffset; i++) {
    if (raw[i] !== ZWSP) count++;
  }
  return count;
}

function handleDelete(direction: "prev" | "next"): boolean {
  const selection = $getSelection();
  if (!$isRangeSelection(selection)) return false;

  const anchor = selection.anchor;
  const anchorNode = anchor.getNode();

  //  텍스트 내부 삭제면 개입하지 않음
  if ($isTextNode(anchorNode)) {
    const raw = anchorNode.getTextContent();
    const visibleOffset = getVisibleOffset(raw, anchor.offset);
    const visibleText = raw.replaceAll(ZWSP, "");

    const isInsideVisibleText =
      visibleText.length > 0 &&
      ((direction === "prev" && visibleOffset > 0) ||
        (direction === "next" && visibleOffset < visibleText.length));

    if (isInsideVisibleText) return false;
  }

  // 인접 노드 탐색
  let target =
    direction === "prev"
      ? anchorNode.getPreviousSibling()
      : anchorNode.getNextSibling();

  // ZWSP는 소비
  while (isZWSP(target)) {
    const next =
      direction === "prev"
        ? target!.getPreviousSibling()
        : target!.getNextSibling();
    target!.remove();
    target = next;
  }

  // 텍스트면 기본 삭제
  if ($isTextNode(target)) {
    return false;
  }

  // 태그면 삭제
  if (isTagNode(target)) {
    target!.remove();
    return true;
  }

  return false;
}

export default function TagDeletionPlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    const removeBackspace = editor.registerCommand(
      KEY_BACKSPACE_COMMAND,
      () => handleDelete("prev"),
      COMMAND_PRIORITY_HIGH
    );

    const removeDelete = editor.registerCommand(
      KEY_DELETE_COMMAND,
      () => handleDelete("next"),
      COMMAND_PRIORITY_HIGH
    );

    return () => {
      removeBackspace();
      removeDelete();
    };
  }, [editor]);

  return null;
}
