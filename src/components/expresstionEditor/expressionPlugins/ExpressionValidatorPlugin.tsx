import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect } from "react";
import { $getRoot, TextNode, type LexicalEditor } from "lexical";
import { expressionSerialize } from "@/components/expresstionEditor/expresstionUtils";

const allowedFunctions: Record<string, (...args: number[]) => number> = {
  Min: (...args) => Math.min(...args),
  Max: (...args) => Math.max(...args),
  Sum: (...args) => args.reduce((a, b) => a + b, 0),
  Avg: (...args) => args.reduce((a, b) => a + b, 0) / args.length,
  Round: (n) => Math.round(n),
  Floor: (n) => Math.floor(n),
  Ceil: (n) => Math.ceil(n),
  Abs: (n) => Math.abs(n),
};

function validateExpression(editor: LexicalEditor): boolean {
  let hasInvalidTypedTag = false;

  const serialized = expressionSerialize(editor.getEditorState());
  if (serialized.trim().length === 0) return true;

  // 유저가 직접 입력한 태그 [string:string] 차단
  editor.getEditorState().read(() => {
    const root = $getRoot();
    root.getAllTextNodes().forEach((node) => {
      if (node instanceof TextNode) {
        if (/\[[^:\]]+:[^\]]+\]/.test(node.getTextContent())) {
          hasInvalidTypedTag = true;
        }
      }
    });
  });
  if (hasInvalidTypedTag) return false;

  // 연속 태그 차단 [tag][tag]
  if (/(\[[^\]]+\])\s*(?=\[[^\]]+\])/.test(serialized)) return false;

  // 태그 → 숫자 치환
  const replaced = serialized.replace(/\[[^\]]+\]/g, "1");

  // 괄호 균형 체크
  let balance = 0;
  for (const c of replaced) {
    if (c === "(") balance++;
    else if (c === ")") balance--;
    if (balance < 0) return false;
  }
  if (balance !== 0) return false;

  // 연속 연산자 차단
  if (/[+\-*/%]{2,}/.test(replaced)) return false;

  // 허용 문자 체크 (콤마는 일단 허용)
  if (/[^0-9+\-*/%.(),\sA-Za-z]/.test(replaced)) return false;

  // 함수 밖 콤마 차단
  const withoutFunctions = replaced.replace(/\b[A-Za-z]+\s*\([^()]*\)/g, "");
  if (/,/.test(withoutFunctions)) return false;

  // 허용되지 않은 함수 호출 차단
  const fnMatches = replaced.match(/\b([A-Za-z]+)\s*\(/g);
  if (fnMatches) {
    for (const match of fnMatches) {
      const fnName = match.replace("(", "").trim();
      if (!allowedFunctions[fnName]) return false;
    }
  }

  // 함수 인자 콤마 규칙
  const functionCalls = replaced.match(/\b[A-Za-z]+\s*\([^()]*\)/g);
  if (functionCalls) {
    for (const call of functionCalls) {
      if (/\(\s*,/.test(call)) return false; // (,1
      if (/,\s*\)/.test(call)) return false; // 1,)
      if (/,(\s*,)+/.test(call)) return false; // 1,,2
    }
  }

  // 계산 가능 여부 확인 (안전 실행)
  try {
    const fn = Function(
      ...Object.keys(allowedFunctions),
      `return (${replaced})`
    );

    fn(...Object.values(allowedFunctions));
    return true;
  } catch {
    return false;
  }
}

export default function ExpressionValidatorPlugin({
  onChangeError,
}: {
  onChangeError: (error: boolean) => void;
}) {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    return editor.registerUpdateListener(() => {
      const isValid = validateExpression(editor);

      onChangeError(!isValid);
    });
  }, [editor]);

  return null;
}
