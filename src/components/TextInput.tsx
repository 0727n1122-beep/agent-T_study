import React, { useState } from "react"; 
import type { Category, Priority } from "../types";

interface TextInputProps {
  onAdd: (text: string, cat: Category, pri: Priority) => void;
}

function TextInput({ onAdd }: TextInputProps) {
  const [inputValue, setInputValue] = useState(""); 
  const [category, setCategory] = useState<Category>("Work");
  const [priority, setPriority] = useState<Priority>("Medium");

  const handleAdd = () => {
    if (inputValue.trim().length > 0 && inputValue.length <= 20) {
      onAdd(inputValue, category, priority); 
      setInputValue(""); 
    }
  };

  return (
    <div style={{ marginBottom: "20px", border: "1px solid #ddd", padding: "15px", borderRadius: "8px" }}>
      <input 
        value={inputValue} 
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="할 일을 입력하세요"
      />
      <button onClick={handleAdd}>추가</button>
    </div>
  );
}

export default TextInput; 