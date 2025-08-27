/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { supabase } from "@/config/supabase";
import { TodoContext } from "@/contexts/TodoProvider";
import { Todo } from "@/types/share-types";
import React, { useContext, useEffect, useState } from "react";

const ClientTestPage = () => {
  const { todos, addTodo } = useContext(TodoContext);

  const [isError, setError] = useState<string | null>(null);
  const [isLoading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const getTodos = async () => {
      setLoading(true);
      const { data, error, status } = await supabase
        .from("db3_todos")
        .select("*");
      if (status !== 200) {
        if (error instanceof Error) {
          setError(error?.message);
        }
        return;
      }
      const todos = data as Todo[];
      if (todos) setLoading(false);
      addTodo(todos || null);
    };
    getTodos();
  }, []);

  if (isLoading) return <>Loading . . . </>;
  if (isError) return <> {isError}</>;
  return (
    <React.Fragment>
      <main>
        <pre>{JSON.stringify(todos, null, 2)}</pre>
      </main>
    </React.Fragment>
  );
};

export default ClientTestPage;
