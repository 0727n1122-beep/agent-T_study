import { useState } from "react";
import type { Todo } from "../types";
import { useNavigate } from "react-router-dom";

interface TodoItemProps {
  todo: Todo;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  updateTodo: (id: number, newText: string) => void;
}

function TodoItem({ todo, toggleTodo, deleteTodo, updateTodo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const navigate = useNavigate();

  const handleSave = () => {
    const trimmedText = editText.trim();
    if (!trimmedText) return;

    updateTodo(todo.id, trimmedText);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li style={{ marginBottom: "10px", display: "flex", gap: "5px" }}>
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
        />
        <button onClick={handleSave}>💾save</button>
        <button onClick={handleCancel}>cancel</button>
      </li>
    );
  }

  return (
    <li style={{ marginBottom: "10px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span
          onClick={() => navigate(`/todo/${todo.id}`)}
          style={{
            textDecoration: todo.done ? "line-through" : "none",
            cursor: "pointer",
            flex: 1,
          }}
        >
          {todo.text}
        </span>

        <span>{todo.category}</span>
        <span>{todo.priority}</span>

        <button onClick={() => toggleTodo(todo.id)}>
          {todo.done ? "❌cancel" : "✅complete"}
        </button>

        <button onClick={() => setIsEditing(true)}>✏️edit</button>

        <button onClick={() => deleteTodo(todo.id)}>🗑️delete</button>
      </div>
    </li>
  );
}

export default TodoItem;