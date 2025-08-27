import React from "react";
import { supabase } from "../../config/supabase";

const TestPage = async () => {
  const { data, error } = await supabase.from("tasks").select("*");
  if (error instanceof Error) throw new Error(error?.message);

  const { data: auth } = await supabase.auth.getSession();

  return (
    <React.Fragment>
      <main>
        <pre>{JSON.stringify(data, null, 2)}</pre>
        <pre>{JSON.stringify(auth.session, null, 2)}</pre>
      </main>
    </React.Fragment>
  );
};

export default TestPage;
