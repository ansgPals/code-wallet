export const languages = [
  "python",
  // "javascript",
  // "typescript",
  // "json",
  // "html",
  // "css",
  // "sql",
  // "yaml",
  // "markdown",
  // "dockerfile",
];

export const templates: Record<string, string> = {
  javascript: `// JS 예시\nconsole.log("Hello JS");`,
  python: `# Python 예시\nprint("Hello Python")`,
  typescript: `// TypeScript 예시\nconsole.log("Hello TypeScript");`,
  json: `{"key": "value"}`,
  html: `<!-- HTML 예시 -->\n<h1>Hello HTML</h1>`,
  css: `/* CSS 예시 */\nbody { background-color: #f0f0f0; }`,
  sql: `-- SQL 예시\nSELECT * FROM users;`,
  yaml: `# YAML 예시\nkey: value`,
  markdown: `<!-- Markdown 예시 -->\n# Hello Markdown`,
  dockerfile: `# Dockerfile 예시\nFROM node:18`,
};
