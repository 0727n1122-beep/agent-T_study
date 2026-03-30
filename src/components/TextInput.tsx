// components/TextInput.tsx

import React from "react";
import type { Category, Priority } from "../types";

// 1. 입력창 보여주기
// 2. 입력값 바뀌면 부모 state에 반영
// 3. 글자수 보여주기
// 4. 20자 이상 입력하면 경고, 버튼 비활성화
// 5. 카테고리와 우선순위 선택


interface TextInputProps {
  input: string;
  setInput: (v: string) => void;
  category: Category;      // 추가: 현재 선택된 카테고리
  setCategory: (v: Category) => void; // 추가: 카테고리 변경 함수
  priority: Priority;      // 추가: 현재 선택된 우선순위
  setPriority: (v: Priority) => void; // 추가: 우선순위 변경 함수
  addTodo: () => void; // 매개변수 없고 반환값도 없는 함수 
} // 키보드 이벤트를 처리하는 함수

function TextInput({
  input,
  setInput,
  category,
  setCategory,
  priority,
  setPriority,
  addTodo
}: TextInputProps) {
  const isInputEmpty = input.trim().length === 0;
  const isLong = input.length > 20;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isInputEmpty && !isLong) {
      addTodo();
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <div style={{ marginBottom: "10px" }}>
        <label style={{ marginRight: "8px" }}>카테고리:</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          style={{ marginRight: "12px" }}
        >
          <option value="Work">Work</option>
          <option value="Play">Play</option>
          <option value="Study">Study</option>
          <option value="Exercise">Exercise</option>
          <option value="Other">Other</option>
        </select>

        <label style={{ marginRight: "8px" }}>우선순위:</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter a task (max 20 characters)"
      />

      <button
        onClick={addTodo}
        disabled={isLong || isInputEmpty}
        style={{ marginLeft: "8px" }}
      >
        Add
      </button>

      <p>Character count: {input.length}/20</p>

      {isLong && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          Cannot enter more than 20 characters.
        </p>
      )}
    </div>
  );
}

export default TextInput;
