Step Indicator 형식이 3가지 여서 합성 컴포넌트 형식으로 만들었습니다.
아래와 같이 사용 바랍니다.

## Cat

```js
<Step.Cat currentStep={step} totalSteps={["step1", "step2", "step3"]} />
```

currentStep : 현재 스텝(index+1)
totalSteps : 스텝명 배열열

## Row, Column

```js
<Step.Column
  // <Step.Row props 동일
  currentStep={3}
  totalSteps={[
    {
      label: "차트선택",
      description: "차트선택 완료가 필요합니다.\n차트를 선택해주세요",
    },
    {
      label: "데이터선택",
      description: "데이터선택 완료가 필요합니다.\n데이터를 선택해주세요",
    },
    {
      label: "미리보기",
      description: "미리보기 완료가 필요합니다.\n미리보기를 확인해주세요",
    },
  ]}
/>
```

currentStep : 현재 스텝(index+1)
totalSteps : label- 스텝 라벨
description - 스텝 설명 (optianal)
