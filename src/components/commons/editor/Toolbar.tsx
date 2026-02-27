import styled from "@emotion/styled";

interface ToolbarProps {
  onInsertMarkdown: (
    before: string,
    after?: string,
    placeholder?: string
  ) => void;
  className?: string;
}

export default function Toolbar({ onInsertMarkdown, className }: ToolbarProps) {
  const toolbarItems = [
    {
      label: "Bold",
      icon: <strong>B</strong>,
      action: () => onInsertMarkdown("**", "**", "bold text"),
      title: "Add bold text",
    },
    {
      label: "Italic",
      icon: <em>I</em>,
      action: () => onInsertMarkdown("*", "*", "italic text"),
      title: "Add italic text",
    },
    {
      label: "Strikethrough",
      icon: <span style={{ textDecoration: "line-through" }}>S</span>,
      action: () => onInsertMarkdown("~~", "~~", "strikethrough text"),
      title: "Add strikethrough text",
    },
    {
      label: "Divider",
      icon: "|",
      action: () => onInsertMarkdown("\n---\n", "", ""),
      title: "Add horizontal rule",
    },
    {
      label: "Inline Code",
      icon: "</>",
      action: () => onInsertMarkdown("`", "`", "inline code"),
      title: "Add inline code",
    },
    {
      label: "Code Block",
      icon: "</>",
      action: () => onInsertMarkdown("```\n", "\n```", "code block"),
      title: "Add code block",
    },
    {
      label: "Heading 1",
      icon: "H1",
      action: () => onInsertMarkdown("# ", "", "heading"),
      title: "Add heading 1",
    },
    {
      label: "Heading 2",
      icon: "H2",
      action: () => onInsertMarkdown("## ", "", "heading"),
      title: "Add heading 2",
    },
    {
      label: "Heading 3",
      icon: "H3",
      action: () => onInsertMarkdown("### ", "", "subheading"),
      title: "Add heading 3",
    },
    {
      label: "Link",
      icon: "🔗",
      action: () => onInsertMarkdown("[", "](url)", "link text"),
      title: "Add link",
    },
    {
      label: "Quote",
      icon: "❝",
      action: () => onInsertMarkdown("> ", "", "quote"),
      title: "Add quote",
    },

    {
      label: "Unordered List",
      icon: "•",
      action: () => onInsertMarkdown("- ", "", "list item"),
      title: "Add unordered list item",
    },
    {
      label: "Ordered List",
      icon: "1.",
      action: () => onInsertMarkdown("1. ", "", "list item"),
      title: "Add ordered list item",
    },
    {
      label: "Task List",
      icon: "☑️",
      action: () => onInsertMarkdown("- [ ] ", "", "task item"),
      title: "Add task list item",
    },
    {
      label: "Divider",
      icon: "|",
      action: () => onInsertMarkdown("\n---\n", "", ""),
      title: "Add horizontal rule",
    },
    {
      label: "Table",
      icon: "⊞",
      action: () =>
        onInsertMarkdown(
          "| Header 1 | Header 2 |\n|----------|----------|\n| Cell 1   | Cell 2   |",
          "",
          ""
        ),
      title: "Add table",
    },
  ];

  return (
    <ToolbarContainer className={className}>
      {toolbarItems.map((item, index) => (
        <ToolbarButton
          key={index}
          onClick={item.action}
          title={item.title}
          aria-label={item.label}
        >
          {item.icon}
        </ToolbarButton>
      ))}
    </ToolbarContainer>
  );
}

const ToolbarContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 0.8rem 1.2rem;
  border-bottom: 0.1rem solid ${(props) => props.theme.colors.neutrals200};
  background-color: ${(props) => props.theme.colors.gray50};
  flex-wrap: wrap;
  gap: 0.4rem;
  min-height: 4rem;
`;

const ToolbarButton = styled.button`
  background: none;
  border: 0.1rem solid ${(props) => props.theme.colors.neutrals200};
  border-radius: 0.4rem;
  padding: 0.6rem 1rem;
  cursor: pointer;
  font-size: 1.2rem;
  color: ${(props) => props.theme.colors.neutrals600};
  transition: all 0.2s;
  min-width: 2.8rem;
  height: 2.8rem;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: ${(props) => props.theme.colors.neutrals100};
    border-color: ${(props) => props.theme.colors.neutrals300};
    color: ${(props) => props.theme.colors.black};
  }

  &:active {
    background-color: ${(props) => props.theme.colors.neutrals200};
  }

  &:focus {
    outline: 0.2rem solid ${(props) => props.theme.colors.primary500};
    outline-offset: 0.2rem;
  }
`;
