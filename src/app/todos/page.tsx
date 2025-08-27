import React from "react";
import { supabase } from "../../config/supabase";
import { type Todo } from "@/types/share-types";

const TodoPage = async () => {
  const { data, error, status } = await supabase
    .from("db3_todos")
    .select("*")
    .limit(12);
  if (status !== 200) {
    if (error instanceof Error) throw new Error(error?.message);
    return;
  }
  const todos = data as Todo[];
  return (
    <React.Fragment>
      <main>
        {/* <pre>{JSON.stringify(todos, null, 2)}</pre> */}
        <ul>
          {todos &&
            todos?.map((todo: Todo) => {
              return (
                <li
                  className={`${
                    !todo.isCompleted ? "text-red-600" : "text-green-400"
                  } text-base p-2 `}
                  key={todo.id}
                >
                  {todo.todo}
                </li>
              );
            })}
        </ul>
      </main>
    </React.Fragment>
  );
};

export default TodoPage;
