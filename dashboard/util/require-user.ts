import axios from "axios";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { api } from "./app";

export async function requireUser() {
  const cookieStore = await cookies();

  try {
    const response = await api.get("/auth/get-current-user", {
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        redirect("/");
      }
    }

    redirect("/");
  }
}
