// pages/TodoDetail.tsx
import { useParams, useNavigate } from "react-router-dom";
import type { Todo } from "../types";

interface TodoDetailProps {
  todos: Todo[];
}

function TodoDetail({ todos }: TodoDetailProps) {
  const { id } = useParams();
  const navigate = useNavigate();

  const todo = todos.find((item) => item.id === Number(id));

  if (!todo) {
    return (
      <div>
        <p>Todo not found.</p>
        <button onClick={() => navigate("/")}>Back to list</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo Detail</h2>
      <p><strong>Content:</strong> {todo.text}</p>
      <p><strong>Status:</strong> {todo.done ? "Completed" : "Incomplete"}</p>
      <p><strong>Category:</strong> {todo.category}</p>
      <p><strong>Priority:</strong> {todo.priority}</p>
      <p><strong>Created At:</strong> {todo.createdAt}</p>

      <button onClick={() => navigate("/")}>Back</button>
    </div>
  );
}

export default TodoDetail;