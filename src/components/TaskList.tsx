import type { Todo } from "../types";
import TodoItem from "./TodoItem";

interface TaskListProps {
  todos: Todo[];
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  updateTodo: (id: number, newText: string) => void;
}

function TaskList({
  todos,
  toggleTodo,
  deleteTodo,
  updateTodo,
}: TaskListProps) {
  return (
    <div style={{ marginBottom: "20px", fontSize: "15px", color: "grey" }}>
      <h2>📓Task List</h2>

      {todos.length === 0 ? (
        <p>No tasks registered.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
              updateTodo={updateTodo}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;