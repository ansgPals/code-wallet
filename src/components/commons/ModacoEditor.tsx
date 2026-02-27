import { useState } from "react";

import Editor from "@monaco-editor/react";

import { DARK, VS_DARK, VS_LIGHT, languages, templates } from "@/constants";
import { useThemeStore } from "@/store/themeStore";

export default function MonacoEditor() {
  // 테스트로 만들어본 코드에디터입니다.
  // 손좀 봐야함
  const { mode } = useThemeStore();
  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState(templates[language]);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    setCode(templates[lang]); // 언어 바꾸면 내용도 바뀜
  };

  return (
    <div
      style={{
        height: "500px",
        borderRadius: "8px",
        padding: "20px",
        background: mode === DARK ? "#1e1e1e" : "#fffffe",
        overflow: "hidden",
      }}
    >
      <div style={{ marginBottom: 8 }}>
        <select
          value={language}
          onChange={(e) => handleLanguageChange(e.target.value)}
          style={{
            padding: "6px 10px",
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
        >
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </div>
      <Editor
        theme={mode === DARK ? VS_DARK : VS_LIGHT}
        height="100%"
        language={language}
        value={code}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          automaticLayout: true,
          scrollBeyondLastLine: false,
          lineNumbers: "on",
          tabSize: 4,
        }}
      />
    </div>
  );
}
