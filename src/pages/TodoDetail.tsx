// pages/TodoDetail.tsx
import { useParams, useNavigate } from "react-router-dom";
import type { Todo } from "../types";

interface TodoDetailProps {
  todos: Todo[];
}

function TodoDetail({ todos }: TodoDetailProps) {
  // 1. URL 파라미터에서 id 가져오기
  const { id } = useParams();
  const navigate = useNavigate();

  // 2. ID에 해당하는 투두 항목 찾기
  const todo = todos.find((item) => item.id === Number(id));

  // 3. 투두 항목이 없으면 예외 메시지 보여주기
  if (!todo) {
    return (
      <div>
        <p>Not found.</p>
        <button onClick={() => navigate("/")}>Back to list</button>
      </div>
    );
  }

  // 4. 상세 내용 렌더링
  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo Detail</h2>
      <hr /> 
      <div style={{ marginBottom: "10px", border: "2px solid #ccc", padding: "15px" }}>
        <p><strong>할 일:</strong> {todo.text}</p>
        <p><strong>카테고리:</strong> {todo.category}</p>
        <p><strong>우선순위:</strong> {todo.priority}</p>
        <p><strong>상태:</strong> {todo.done ? "✅ 완료" : "❌ 미완료"}</p>
        <p><strong>생성일:</strong> {todo.createdAt}</p>
      </div>

      <button 
        onClick={() => navigate("/")} 
        style={{ marginTop: "20px", padding: "10px 20px" }}
      >
        뒤로 가기
      </button>
    </div>
  );
}
export default TodoDetail;