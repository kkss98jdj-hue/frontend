import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { 
  getProductById, 
  getProductDescription,
  getProductImages,
  getProductVariants,
  getInventoryByProduct
} from "@/lib/api/admin";
import ProductDetail from "@/app/admin/components/ProductDetail";
import { Package } from "lucide-react";

export default async function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    throw new Error("Not authenticated");
  }

  try {
    const [product, description, images, variants, inventory] = await Promise.all([
      getProductById(token, params.id),
      getProductDescription(token, params.id),
      getProductImages(token, params.id),
      getProductVariants(token, params.id),
      getInventoryByProduct(token, params.id)
    ]);

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="bg-organic-50 p-3 rounded-lg">
              <Package className="h-6 w-6 text-organic-600" />
            </div>
            <div className="ml-4">
              <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
              <p className="text-sm text-gray-500">Manage product details</p>
            </div>
          </div>
          <button
            onClick={() => window.history.back()}
            className="px-4 py-2 border border-gray-300 rounded-md text-sm"
          >
            ← Back
          </button>
        </div>

        <ProductDetail
          product={product}
          description={description}
          images={images}
          variants={variants}
          inventory={inventory}
          token={token}
        />
      </div>
    );
  } catch (error) {
    notFound();
  }
}