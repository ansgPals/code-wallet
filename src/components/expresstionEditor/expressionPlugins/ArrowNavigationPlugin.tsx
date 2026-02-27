import { useEffect } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  KEY_ARROW_LEFT_COMMAND,
  KEY_ARROW_RIGHT_COMMAND,
  COMMAND_PRIORITY_HIGH,
  $getSelection,
  $isRangeSelection,
  TextNode,
} from "lexical";

//   ZWSP(\u200B) 때문에
//   Arrow 이동이 두 번 필요한 이슈 해결용

export function ArrowControlPlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    const unregisterRight = editor.registerCommand(
      KEY_ARROW_RIGHT_COMMAND,
      () => {
        let handled = false;

        editor.update(() => {
          const selection = $getSelection();
          if (!$isRangeSelection(selection)) return;

          const { anchor } = selection;
          const node = anchor.getNode();

          if (!(node instanceof TextNode)) return;

          const text = node.getTextContent();
          let offset = anchor.offset;

          // 오른쪽에 ZWSP가 연속으로 있으면 스킵
          while (text[offset] === "\u200B") {
            selection.modify("move", false, "character");
            offset++;
            handled = true;
          }
        });

        return handled;
      },
      COMMAND_PRIORITY_HIGH
    );

    const unregisterLeft = editor.registerCommand(
      KEY_ARROW_LEFT_COMMAND,
      () => {
        let handled = false;

        editor.update(() => {
          const selection = $getSelection();
          if (!$isRangeSelection(selection)) return;

          const { anchor } = selection;
          const node = anchor.getNode();

          if (!(node instanceof TextNode)) return;

          const text = node.getTextContent();
          let offset = anchor.offset - 1;

          while (text[offset] === "\u200B") {
            selection.modify("move", true, "character");
            offset--;
            handled = true;
          }
        });

        return handled;
      },
      COMMAND_PRIORITY_HIGH
    );

    return () => {
      unregisterRight();
      unregisterLeft();
    };
  }, [editor]);

  return null;
}
