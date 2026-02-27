## 소개

- 데이트 픽커
- 싱글 픽커와, 기간 픽커 두가지를 제공하는 합성 컴포넌트입니다.

### 사용예시

```jsx
import { DatePicker } from "@/components/commons/DatePicker";
import { useState } from "react";

export default function CalendarDemo() {
  const [date, setDate] = useState<string | undefined>();
  const [range, setRange] = useState<string[]>(["2022-04-13", "2022-04-15"]);
  const [range2, setRange2] = useState<string[]>([]);
  // startDate,   endDate
  const handleDateChange = (date: string | undefined) => {
    setDate(date);
  };

  const handleRangeChange = (range: string[]) => {
    setRange(range);
  };
  const handleRange2Change = (range: string[]) => {
    setRange2(range);
  };

  return (
    <div>
     {/* // 싱글픽커 사용 예시 */}
      <DatePicker.SinglePicker value={date} onChange={handleDateChange} />
      <br />
      {/* // 기간픽커 사용 예시 */}
      <DatePicker.RangePicker value={range} onChange={handleRangeChange} />
      <br />
      {/* // props options 사용 예시 */}
      <DatePicker.RangePicker
        label="기간입력"
        value={range2}
        name="datePicker"
        isRequired={true}
        dateFormat={"YYYY-MM-DD"}
        onChange={handleRange2Change}
        isError={range2.length < 2}
        helperText={{
          text: range2.length < 2 ? "날짜는 필수 입력 사항입니다." : "",
          color: "error",
          icon: "alert-filled",
        }}
        width="500px"
      />
    </div>
  );
}



```
