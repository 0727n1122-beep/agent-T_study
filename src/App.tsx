import { useState } from "react";
import TextInput from "./components/TextInput";
import TaskList from "./components/TaskList";
import UserProfile from "./components/UserProfile";

export interface Todo {
  id: number;
  text: string;
  done: boolean;
}

function App() {
  const [input, setInput] = useState<string>(""); //문자열 타입
  const [todos, setTodos] = useState<Todo[]>([]); //투두 배열 타입

  const addTodo = () => {
    const trimmed = input.trim();

    if (trimmed === "" || trimmed.length > 20) return;

    // todos 배열에 새로운 투두 항목을 추가
    const newTodo: Todo = {
      id: Date.now(),
      text: trimmed,
      done: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  const toggleTodo = (id: number) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    );

    setTodos(updatedTodos);
  };

  const deleteTodo = (id: number) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };

  return (
    <div style={{ padding: "20px", color: "black" }}>
      <h1>TODO LIST</h1>

      <TextInput
        input={input}
        setInput={setInput}
        addTodo={addTodo}
        handleKeyDown={handleKeyDown}
      />

      <TaskList
        todos={todos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
      />

      <UserProfile />
    </div>
  );
}

export default App;