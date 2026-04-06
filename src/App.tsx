import { useState, useMemo, useEffect, useReducer } from "react"; 
import { Routes, Route } from "react-router-dom";
import { todoReducer } from "./reducer/todoReducer";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { Todo, Category, Priority, FilterStatus } from "./types"; // import type 사용
import TextInput from "./components/TextInput";
import TaskList from "./components/TaskList";
import TodoDetail from "./pages/TodoDetail";

function App() {
  const [localTodos, setLocalTodos] = useLocalStorage<Todo[]>("todos", []);
  const [todos, dispatch] = useReducer(todoReducer, localTodos);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("All");

  return (
    <div style={{ padding: "20px" }}>
      <h1>TODO LIST</h1>
      <Routes>
        <Route path="/" element={
          <>
            {/* 매개변수 타입 명시로 에러 해결 */}
            <TextInput onAdd={(text: string, cat: Category, pri: Priority) => {
              dispatch({ 
                type: 'ADD', 
                payload: { id: Date.now(), text, done: false, category: cat, priority: pri, createdAt: new Date().toLocaleString() } 
              });
            }} />
            <TaskList 
              todos={todos} 
              onToggle={(id: number) => dispatch({ type: 'TOGGLE', payload: id })}
              onDelete={(id: number) => dispatch({ type: 'DELETE', payload: id })}
              onUpdate={(id: number, text: string) => dispatch({ type: 'UPDATE', payload: { id, text } })}
            />
          </>
        } />
        <Route path="/todo/:id" element={<TodoDetail todos={todos} />} />
      </Routes>
    </div>
  );
}

export default App; // 반드시 App으로 내보내기