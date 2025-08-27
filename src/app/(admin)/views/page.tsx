import { supabaseAdmin } from "@/config/supabase";
import { insertView } from "@/helper/test-helper";
import { revalidatePath } from "next/cache";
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
        <form
          action={async () => {
            "use server";
            await insertView("test three");
            revalidatePath("/views");
          }}
        >
          <button
            className="text-red-600 p-2 border-2 border-red-600 rounded-2xl mx-auto my-2"
            type="submit"
          >
            Add View Test
          </button>
        </form>
        <pre>{JSON.stringify(views, null, 2)}</pre>
      </main>
    </React.Fragment>
  );
};

export default ViewPage;
