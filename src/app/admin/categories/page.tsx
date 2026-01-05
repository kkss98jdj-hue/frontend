// app/admin/categories/page.tsx
import { cookies } from "next/headers";
import { getAdminCategories } from "@/lib/api/admin";
import CategoriesClient from "./CategoriesClient";

export default async function AdminCategoriesPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    throw new Error("Not authenticated");
  }

  const categories = await getAdminCategories(token);

  return (
    <CategoriesClient
      categories={categories}
      token={token}
    />
  );
}
