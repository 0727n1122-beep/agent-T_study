// src/types.ts
// 공통으로 쓸 타입을 정의 

export type Category = "Work" | "Play" | "Study" | "Exercise" | "Other";
export type Priority = "High" | "Medium" | "Low";
export type FilterStatus = "All" | "Done" | "Todo";

export interface Todo {
  id: number;
  text: string;
  done: boolean;
  category: Category;   // 추가됨
  priority: Priority;   // 추가됨
  createdAt: string;    // 추가됨 (상세 페이지용)
}

// 이렇게 하는 이유는 App.tsx에서 Todo 인터페이스를 정의하면 다른 컴포넌트에서 사용할 때마다 App.tsx를 import 해야 하는데, types.ts에 정의해두면 필요한 컴포넌트에서 types.ts만 import 하면 되기 때문