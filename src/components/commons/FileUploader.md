드래그 앤 드롭: 파일을 드래그해 영역에 놓으면 업로드
클릭 업로드: 영역 클릭으로 파일 선택
파일 목록 표시: 업로드된 파일 이름과 크기 표시
파일 삭제: 개별 파일 삭제
에러 처리: 파일 크기 초과, 형식 오류 등 처리
커스터마이징 가능한 props:
onFileChange: 파일 변경 시 콜백
accept: 허용 파일 형식 (예: ".pptx" 또는 [".dll", ".exe"])
multiple: 다중 파일 선택 여부
maxSize: 최대 파일 크기 (bytes)
disabled: 비활성화

```js
// DLL 파일만 업로드
<FileUploader
  accept=".pptx"
  maxSize={10 * 1024 * 1024} // 10MB
  onFileChange={(files) => console.log(files)}
/>

// 여러 파일 형식 허용
<FileUploader
  accept={[".dll", ".exe", ".so"]}
  multiple={true}
/>

```
