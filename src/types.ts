export type Category = "Work" | "Play" | "Study" | "Exercise" | "Other";
export type Priority = "High" | "Medium" | "Low";
export type FilterStatus = "All" | "Todo" | "Done";

export interface Todo {
  id: number;
  text: string;
  done: boolean;
  category: Category;
  priority: Priority;
  createdAt: string;
}

export type TodoAction =
  | { type: 'SET_TODOS'; payload: Todo[] }
  | { type: 'ADD'; payload: Todo }
  | { type: 'TOGGLE'; payload: number }
  | { type: 'DELETE'; payload: number }
  | { type: 'UPDATE'; payload: { id: number; text: string } };