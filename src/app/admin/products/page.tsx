// app/admin/products/page.tsx
import { cookies } from "next/headers";
import { getAdminProducts, getAdminCategories } from "@/lib/api/admin";
import ProductsClient from "./ProductsClient";

export default async function AdminProductsPage() {
  const cookieStore = await cookies();   // ✅ await
  const token = cookieStore.get("access_token")?.value;
  if (!token) throw new Error("Not authenticated");

  const [products, categories] = await Promise.all([
    getAdminProducts(token),
    getAdminCategories(token),
  ]);

  return (
    <ProductsClient
      products={products}
      categories={categories}
      token={token}
    />
  );
}
