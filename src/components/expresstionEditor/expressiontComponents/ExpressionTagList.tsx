import { columnBoxStyles } from "@/styles/modules";
import styled from "@emotion/styled";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { insertTag } from "@/components/expresstionEditor/expresstionUtils";
import type { TagListData } from "@/types/api/mvp1/channels";
import Loading from "@/components/commons/Loading";
import { highlightText } from "@/utils";

interface ExpressionTagListProps {
  onHoverTag: (id: string | null) => void;
  tags: TagListData | undefined;
  isLoading: boolean;
  searchKeyword: string;
}
export function ExpressionTagList(props: ExpressionTagListProps) {
  const { onHoverTag, tags, isLoading, searchKeyword } = props;
  const [editor] = useLexicalComposerContext();
  return (
    <TagListWrap>
      <div>
        {tags?.items?.map((t) => (
          <TagButton
            key={t.id}
            onMouseEnter={() => onHoverTag(t.id)}
            onMouseLeave={() => onHoverTag(null)}
            onClick={() => editor.update(() => insertTag(t.id, t.name))}
          >
            <span
              dangerouslySetInnerHTML={{
                __html: highlightText(t.name, searchKeyword),
              }}
            />
          </TagButton>
        ))}
        {isLoading && <Loading />}
        {(tags?.items?.length ?? 0) < 1 && (
          <StyledTagListEmpty>
            <p>검색된 태그가 없습니다.</p>
            <p>채널과 디바이스를 선택하고 검색해주세요.</p>
          </StyledTagListEmpty>
        )}
      </div>
    </TagListWrap>
  );
}

const TagListWrap = styled.div`
  ${columnBoxStyles};
  justify-content: flex-start;
  height: 13rem;
  position: relative;
  > div {
    ${columnBoxStyles};
    justify-content: flex-start;
    width: 30rem;
    border: 0.1rem solid ${({ theme }) => theme.colors.neutrals400};

    border-radius: 0.6rem;
    height: 100%;
    padding: 0.5rem;
    overflow-y: auto;
  }
`;
const StyledTagListEmpty = styled.div`
  ${columnBoxStyles};
  justify-content: center;
  align-items: center;
  height: 100%;

  > p {
    font-size: 1.2rem;
    font-weight: 500;
    color: ${(props) => props.theme.colors.neutrals500};
  }
`;
const TagButton = styled.button`
  padding: 0.5rem 1rem;
  border-radius: 0.3rem;

  background: ${({ theme }) => theme.colors.white};
  cursor: pointer;
  &:not(:last-of-type) {
    border-bottom: 0.1rem solid ${({ theme }) => theme.colors.neutrals400};
  }
  &:hover {
    background: ${({ theme }) => theme.colors.neutrals100};
  }
`;
