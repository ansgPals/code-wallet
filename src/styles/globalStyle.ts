import { css } from "@emotion/react";
import reset from "emotion-reset";

import { fontFaces } from "@/styles/fonts";
import { type CurrentTheme } from "@/styles/theme";

export const globalStyle = (theme: CurrentTheme) => css`
  ${reset};
  ${fontFaces};

  html,
  body {
    font-size: 62.5%;
    font-family:
      "Pretendard",
      -apple-system,
      BlinkMacSystemFont,
      "Segoe UI",
      "Roboto",
      "Oxygen",
      "Ubuntu",
      "Cantarell",
      "Fira Sans",
      "Droid Sans",
      "Helvetica Neue",
      sans-serif;
    color: ${theme.colors.black};
    background-color: ${theme.colors.neutrals100};
    line-height: 1.3;
    scroll-behavior: smooth;
    scrollbar-gutter: stable;
    -webkit-text-size-adjust: none;
  }

  *,
  *::before,
  *::after {
    margin: 0;
    padding: 0;
    border: 0;
    box-sizing: border-box;
    -webkit-box-sizing: border-box;
    -moz-box-sizing: border-box;
    word-break: break-all;
    white-space: normal;
    text-overflow: clip;
    font-family:
      "Pretendard",
      -apple-system,
      BlinkMacSystemFont,
      "Segoe UI",
      "Roboto",
      "Oxygen",
      "Ubuntu",
      "Cantarell",
      "Fira Sans",
      "Droid Sans",
      "Helvetica Neue",
      sans-serif;
  }
  .search-highlight-text {
    background-color: rgba(255, 255, 0, 0.53);
    color: ${theme.colors.neutrals900};
  }

  html,
  body,
  div,
  span,
  applet,
  object,
  iframe,
  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  p,
  blockquote,
  pre,
  a,
  abbr,
  acronym,
  address,
  big,
  cite,
  code,
  del,
  dfn,
  em,
  img,
  ins,
  kbd,
  q,
  s,
  samp,
  small,
  strike,
  strong,
  sub,
  sup,
  tt,
  var,
  b,
  u,
  i,
  center,
  dl,
  dt,
  dd,
  ol,
  ul,
  li,
  fieldset,
  form,
  label,
  legend,
  table,
  caption,
  tbody,
  tfoot,
  thead,
  tr,
  th,
  td,
  article,
  aside,
  canvas,
  details,
  embed,
  figure,
  figcaption,
  footer,
  header,
  hgroup,
  menu,
  nav,
  output,
  ruby,
  section,
  summary,
  time,
  mark,
  audio,
  video {
    vertical-align: baseline;
  }

  article,
  aside,
  details,
  figcaption,
  figure,
  footer,
  header,
  hgroup,
  menu,
  nav,
  section {
    display: block;
  }

  ol,
  ul {
    list-style: none;
  }

  blockquote,
  q {
    quotes: none;
  }
  blockquote:before,
  blockquote:after,
  q:before,
  q:after {
    content: "";
    content: none;
  }

  table {
    border-collapse: collapse;
    border-spacing: 0;
  }

  a {
    text-decoration: none;
    color: inherit;
    cursor: pointer;
  }

  button {
    background: transparent;
    cursor: pointer;
  }

  img,
  video {
    vertical-align: middle;
    max-width: 100%;
  }

  b,
  strong {
    font-weight: 700;
  }

  textarea,
  input,
  select {
    outline: none;
    background: none;
    resize: none;
    -webkit-border-radius: 0;
    border-radius: 0;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    vertical-align: middle;
  }

  input:focus,
  input:active,
  button:focus,
  button:active,
  textarea:focus,
  textarea:active,
  a:focus,
  a:active {
    outline: none;
  }

  *::-webkit-scrollbar {
    width: 0.6rem;
    height: 0.8rem;
  }

  *::-webkit-scrollbar-thumb {
    border-radius: 2rem;
    background: ${theme.colors.neutrals300};
  }

  *::-webkit-scrollbar-track {
    border-radius: 0.4rem;
    background: transparent;
  }
`;
