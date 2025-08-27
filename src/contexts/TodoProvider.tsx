"use client";
import { Todo } from "@/types/share-types";
import React, { createContext, ReactNode, useState } from "react";

type TodoContextType = {
  todos: Todo[] | null;
  addTodo: (todo: Todo[]) => void;
};

export const TodoContext = createContext<TodoContextType>({
  todos: [],
  addTodo: () => {},
});

const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[] | null>([]);

  const addTodo = (todos: Todo[]) => {
    setTodos((prev) => (prev != null ? [...prev, ...todos] : null));
  };

  return (
    <TodoContext.Provider value={{ todos, addTodo }}>
      {children}
    </TodoContext.Provider>
  );
};

export default TodoProvider;
