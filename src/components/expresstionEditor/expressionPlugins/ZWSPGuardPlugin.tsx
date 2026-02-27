import { TextNode } from "lexical";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect } from "react";
import TagNode from "@/components/expresstionEditor/tagNodeClass";
import { ZWSP } from "@/constants";

export default function ZWSPGuardPlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    return editor.registerNodeTransform(TagNode, (tag) => {
      const next = tag.getNextSibling();

      // Tag 뒤에 TextNode가 없으면 ZWSP 하나를 뒤어 삽입
      if (!(next instanceof TextNode)) {
        tag.insertAfter(new TextNode(ZWSP));
      }
    });
  }, [editor]);

  return null;
}
