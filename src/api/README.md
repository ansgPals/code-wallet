### 사용방법

- src > api > service 에 api 엔드포인트의 첫번째 분류를 기준으로 dir 등록
- src > api > index.ts 에 추가한 dir export
- 아래와 같이 사용.

```js

import { useApiDelete, useApiPost, useApiPut, useApiQuery } from "@/api";

interface PostDataItem {
  id: number;
  title: string;
  body: string;
  userId: number;
}
interface ResPost {
  id: number;
  title: string;
  body: string;
  userId: number;
}


export function useGetPosts(params?: Record<string, unknown>) {
  // <리스폰즈 값 타입 <PostDataItem으로 이루어진 배열이다아~~>>
  return useApiQuery<PostDataItem[]>({ url: "/posts", params });
}

export function useCreatePost() {
  // <리스폰즈 값 타입, 리퀘스트바디타입 <PostDataItem중 title, body, userId 타입을 담을거다~~>>
  return useApiPost<ResPost, Pick<PostDataItem, "title" | "body" | "userId">>(
    "/posts"
  );
}

export function useUpdatePost(id: number) {
  return useApiPut<
    PostDataItem,
    // <리퀘스트바디타입 <PostDataItem중 title, body, userId 타입을 담을건데! Partial=모두 옵셔널이다아~~>>
    Partial<Pick<PostDataItem, "title" | "body" | "userId">>
  >(`/posts/${id}`, {});
}

export function useDeletePost(id: number) {
  // <리스폰즈 값 타입 <unknown= 아무튼 리턴값이 있을거다아~~>>
  return useApiDelete<unknown>(`/posts/${id}`);
}

// 사용예시
export const TestPage = () => {
  const { data, isLoading, error, refetch } = useGetPosts({
    page: 1,
    limit: 10,
  });

  const qc = useQueryClient();
  const { mutate: createPost } = useCreatePost();
  const { mutate: updatePost } = useUpdatePost(1);
  const { mutate: deletePost } = useDeletePost(1);

  const onClickPost = async () => {
    await createPost(
      { title: "test", body: "test", userId: 1 },
      {
        onSuccess: (res) => {
          qc.invalidateQueries({ queryKey: ["GET", "/api/posts"] });
          console.log(res);
        },
        onError: () => {
          console.log("createPost error");
        },
      }
    );
  };
  const onClickPut = () => {
    updatePost(
      { title: "test22", body: "test123", userId: 1 },
      {
        onSuccess: () => {
          refetch();
        },
      }
    );
  };
  const onClickDelete = () => {
    deletePost();
  };
  return (
    <div>
      TestPage
      <button onClick={onClickPost}>post!</button>
      <button onClick={onClickPut}>put!</button>
      <button onClick={onClickDelete}>delete!</button>
    </div>
  );
};






```
