import React from "react";

// 1. 입력창 보여주기
// 2. 입력값 바뀌면 부모 state에 반영
// 3. 글자수 보여주기
// 4. 20자 이상 입력하면 경고, 버튼 비활성화

interface TextInputProps {
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>; // 문자열 state를 바꿈
  addTodo: () => void; // 매개변수 없고 반환값도 없는 함수 
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
} // 키보드 이벤트를 처리하는 함수

function TextInput({
  input,
  setInput,
  addTodo,
  handleKeyDown,
}: TextInputProps) {
  const isLong = input.length > 20;

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="할 일을 입력하세요. ToDoにタスクを入力してください。"
      />

      <button
        onClick={addTodo}
        disabled={isLong || input.trim() === ""}
      >
        추가
      </button>

      <p>글자 수: {input.length}/20</p>

      {isLong && (
        <p style={{ color: "red", fontWeight: "bold" }}>20자 이상은 입력이 불가능합니다. 20文字以上は入力できないようになっています。</p>
      )}
    </div>
  );
}

export default TextInput;