import styled from "@emotion/styled";

import MarkdownEditor from "@/components/commons/editor/MarkdownEditor";

export default function Editor() {
  const handleMarkdownChange = (value: string) => {
    console.log("Markdown content:", value);
  };

  return (
    <Container>
      <MarkdownEditor
        initialValue={``}
        onChange={handleMarkdownChange}
        height="50rem"
      />
    </Container>
  );
}

const Container = styled.div`
  padding: 2.4rem;
  max-width: 120rem;
  margin: 0 auto;
`;
