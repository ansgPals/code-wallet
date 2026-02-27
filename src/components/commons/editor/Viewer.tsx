import styled from "@emotion/styled";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface ViewerProps {
  content: string;
  className?: string;
}

export default function Viewer({ content, className }: ViewerProps) {
  if (!content.trim()) {
    return (
      <ViewerContainer className={className}>
        <EmptyState>Nothing to preview</EmptyState>
      </ViewerContainer>
    );
  }

  return (
    <ViewerContainer className={className}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <StyledH1>{children}</StyledH1>,
          h2: ({ children }) => <StyledH2>{children}</StyledH2>,
          h3: ({ children }) => <StyledH3>{children}</StyledH3>,
          p: ({ children }) => <StyledP>{children}</StyledP>,
          code: ({ children, className }) => {
            const isInline = !className;
            return isInline ? (
              <InlineCode>{children}</InlineCode>
            ) : (
              <CodeBlock className={className}>{children}</CodeBlock>
            );
          },
          pre: ({ children }) => <StyledPre>{children}</StyledPre>,
          blockquote: ({ children }) => (
            <StyledBlockquote>{children}</StyledBlockquote>
          ),
          ul: ({ children }) => <StyledUl>{children}</StyledUl>,
          ol: ({ children }) => <StyledOl>{children}</StyledOl>,
          li: ({ children }) => <StyledLi>{children}</StyledLi>,
          a: ({ children, href }) => (
            <StyledLink href={href}>{children}</StyledLink>
          ),
          hr: () => <StyledHr />,
          table: ({ children }) => <StyledTable>{children}</StyledTable>,
          th: ({ children }) => <StyledTh>{children}</StyledTh>,
          td: ({ children }) => <StyledTd>{children}</StyledTd>,
        }}
      >
        {content}
      </ReactMarkdown>
    </ViewerContainer>
  );
}

const ViewerContainer = styled.div`
  width: 100%;
  height: 100%;
  padding: 1.6rem;
  overflow-y: auto;
  background: #fff;
  border: 0.1rem solid #e1e5e9;
  border-radius: 0.6rem;
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica,
    Arial, sans-serif;
  font-size: 1.4rem;
  line-height: 1.6;
`;

const EmptyState = styled.div`
  color: #6a737d;
  font-style: italic;
  text-align: center;
  padding-top: 6rem;
`;

const StyledH1 = styled.h1`
  font-size: 2em;
  font-weight: bold;
  margin-bottom: 1.6rem;
  color: #24292e;
`;

const StyledH2 = styled.h2`
  font-size: 1.5em;
  font-weight: bold;
  margin-bottom: 1.2rem;
  color: #24292e;
`;

const StyledH3 = styled.h3`
  font-size: 1.25em;
  font-weight: bold;
  margin-bottom: 0.8rem;
  color: #24292e;
`;

const StyledP = styled.p`
  margin-bottom: 1.6rem;
  color: #24292e;
`;

const InlineCode = styled.code`
  background-color: #f6f8fa;
  padding: 0.2rem 0.4rem;
  border-radius: 0.3rem;
  font-size: 0.85em;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  color: #24292e;
`;

const CodeBlock = styled.code`
  background-color: #f6f8fa;
  padding: 1.6rem;
  border-radius: 0.6rem;
  font-size: 0.85em;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  display: block;
  overflow-x: auto;
`;

const StyledPre = styled.pre`
  background-color: #f6f8fa;
  padding: 1.6rem;
  border-radius: 0.6rem;
  overflow: auto;
  font-size: 0.85em;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  margin-bottom: 1.6rem;
`;

const StyledBlockquote = styled.blockquote`
  border-left: 0.4rem solid #dfe2e5;
  padding-left: 1.6rem;
  margin: 1.6rem 0;
  color: #6a737d;
`;

const StyledUl = styled.ul`
  margin-bottom: 1.6rem;
  padding-left: 2.4rem;
`;

const StyledOl = styled.ol`
  margin-bottom: 1.6rem;
  padding-left: 2.4rem;
`;

const StyledLi = styled.li`
  margin-bottom: 0.4rem;
`;

const StyledLink = styled.a`
  color: #0366d6;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const StyledHr = styled.hr`
  border: none;
  border-top: 0.1rem solid #e1e4e8;
  margin: 2.4rem 0;
`;

const StyledTable = styled.table`
  border-collapse: collapse;
  width: 100%;
  margin-bottom: 1.6rem;
`;

const StyledTh = styled.th`
  border: 0.1rem solid #d1d5da;
  padding: 0.8rem 1.2rem;
  background-color: #f6f8fa;
  font-weight: bold;
  text-align: left;
`;

const StyledTd = styled.td`
  border: 0.1rem solid #d1d5da;
  padding: 0.8rem 1.2rem;
`;
