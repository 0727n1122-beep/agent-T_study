// App.tsx
import { useState, useMemo } from "react";
import { Routes, Route } from "react-router-dom";
import type { Todo, Category, Priority, FilterStatus } from "./types";
import TextInput from "./components/TextInput";
import TaskList from "./components/TaskList";
import TodoDetail from "./pages/TodoDetail";

function App() {
  const [input, setInput] = useState<string>(""); //문자열 타입
  const [todos, setTodos] = useState<Todo[]>([]); //투두 배열 
  
  const [category, setCategory] = useState<Category>("Work");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("All");
  const [filterCategory, setFilterCategory] = useState<Category | "All">("All");


    const addTodo = () => {
     if (!input.trim() || input.length > 20) return;
  
    // todos 배열에 새로운 투두 항목을 추가
    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      done: false,
      category,
      priority,
      createdAt: new Date().toLocaleString(),
    };

    setTodos(prev => [...prev, newTodo]);
    setInput("");
  };

  // 렌더링 직전에 계산하되, useMemo로 최적화
const filteredAndSortedTodos = useMemo(() => {
    return todos
      .filter((todo) => {
        // filterStatus에 따라 보여줄 항목 결정
        const matchStatus = filterStatus === "Done" ? todo.done : filterStatus === "Todo" ? !todo.done : true; 
        // All이면 다 보여주고, Done이면 done이 true인 것만, Todo이면 done이 false인 것만 보여줌
        const matchCategory = filterCategory === "All" ? true : todo.category === filterCategory;
        return matchStatus && matchCategory;
      })
      .toSorted((a, b) => {
        const priorityOrder = { "High": 3, "Medium": 2, "Low": 1 };
        const diff = priorityOrder[b.priority] - priorityOrder[a.priority];
        return diff !== 0 ? diff : b.id - a.id; // 우선순위 같으면 최신순
      });
  }, [todos, filterStatus, filterCategory]); 


  const toggleTodo = (id: number) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    );
    setTodos(updatedTodos);
  }; // 특정 ID의 투두 항목의 done 상태를 토글하는 함수

  const deleteTodo = (id: number) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };

   const updateTodo = (id: number, newText: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text: newText } : t));
  }; // 특정 ID의 투두 항목의 텍스트를 업데이트하는 함수

  return (
    <div className="App" style={{ padding: "20px", color: "black" }}>
      <h1>PRO TODO LIST</h1>

      {/* 필터 탭 UI */}
      <div style={{ marginBottom: "10px" }}>
        {(["All", "Todo", "Done"] as FilterStatus[]).map(status => (
          <button 
            key={status} 
            onClick={() => setFilterStatus(status)}
            style={{ fontWeight: filterStatus === status ? "bold" : "normal" }}
          >
            {status}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label style={{ marginRight: "8px" }}>카테고리 필터:</label>
         <select value={filterCategory}
         onChange={(e) => setFilterCategory(e.target.value as Category | "All")}
  >
    <option value="All">All</option>
    <option value="Work">Work</option>
    <option value="Study">Study</option>
    <option value="Personal">Personal</option>
    <option value="Exercise">Exercise</option>
    <option value="Other">Other</option>
    </select>
    </div>

     <Routes>
      // [Skill: Route 활용 페이지 분리]
        <Route path="/" element={
          <>
            <TextInput 
              input={input} setInput={setInput} 
              category={category} setCategory={setCategory}
              priority={priority} setPriority={setPriority}
              addTodo={addTodo} 
            />
            <TaskList 
              todos={filteredAndSortedTodos} 
              toggleTodo={toggleTodo} 
              deleteTodo={deleteTodo}
              updateTodo={updateTodo}
            />
          </>
        } />
        {/* [Skill: useParams 활용 상세 페이지] */}
        <Route path="/todo/:id" element={<TodoDetail todos={todos} />} />
      </Routes>
    </div>
  );
}

export default App;