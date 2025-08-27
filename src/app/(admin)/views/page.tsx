import { supabaseAdmin } from "@/config/supabase";
import React from "react";

const ViewPage = async () => {
  const {
    data: views,
    error,
    status,
  } = await supabaseAdmin.from("db3_views").select("*");
  console.log({ status, error });
  if (status !== 200) {
    if (error instanceof Error) throw new Error(error?.message);
    return;
  }
  console.log(views);
  return (
    <React.Fragment>
      <main>
        <pre>{JSON.stringify(views, null, 2)}</pre>
      </main>
    </React.Fragment>
  );
};

export default ViewPage;
