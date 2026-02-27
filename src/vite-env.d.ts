/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_IS_PREVIEW: string;
  // 필요한 다른 환경 변수들을 여기에 추가하세요
  // readonly VITE_ANOTHER_VAR: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare const __GIT_COMMIT_HASH__: string;
declare const __GIT_BRANCH__: string;
declare const __GIT_COMMIT_DATE__: string;
declare const __GIT_COMMIT_MESSAGE__: string;
declare const __BUILD_DATE__: string;
