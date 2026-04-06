// src/reducer/todoReducer.ts
import type { Todo, TodoAction } from '../types'; // 1번 줄 수정

export function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case 'SET_TODOS':
      return action.payload;
    case 'ADD':
      return [action.payload, ...state];
    case 'TOGGLE':
      return state.map(todo => todo.id === action.payload ? { ...todo, done: !todo.done } : todo);
    case 'DELETE':
      return state.filter(todo => todo.id !== action.payload);
    case 'UPDATE':
      return state.map(todo => todo.id === action.payload.id ? { ...todo, text: action.payload.text } : todo);
    default:
      return state;
  }
}