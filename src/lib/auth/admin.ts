import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL!;

export async function requireAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  // 🔴 No token → go to login
  if (!token) {
    redirect("/login");
  }

  const res = await fetch(`${API_BASE}/admin/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  // 🔴 Token invalid / expired
  if (!res.ok) {
    redirect("/login");
  }

  return true;
}
