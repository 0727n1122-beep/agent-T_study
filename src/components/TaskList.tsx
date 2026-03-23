import type { Todo } from "../App";

// 1. todos 배열 받아서 화면에 보여주기
// 2. 배열을 화면에 하나씩 출력
// 3. 각 항목에 완료/삭제 버튼 붙이기 

interface TaskListProps {
    todos: Todo[]; // 투두 배열 타입
    toggleTodo: (id: number) => void; // 완료
    deleteTodo: (id: number) => void; // 삭제 
}

function TaskList({
     todos,
     toggleTodo,
     deleteTodo
    }: TaskListProps) {
  return (
    <div  style={{ marginBottom: "20px" }}>
      <h2>할 일 목록 タスク</h2>

      {todos.length === 0 ? (
        <p>등록된 할 일이 없습니다. タスクが登録されていません。</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id} style={{ marginBottom: "20px" }}>
              <span style={{ textDecoration: todo.done ? "line-through" : "none", marginRight: "10px" }}>
                {todo.text}</span>

              <button onClick={() => toggleTodo(todo.id)}>
                {todo.done ? "취소" : "완료"} {/* 완료 상태에 따라 버튼 텍스트 변경 */}
              </button>

              <button onClick={() => deleteTodo(todo.id)}
                style ={{ marginLeft: "10px" }}>
                삭제
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;