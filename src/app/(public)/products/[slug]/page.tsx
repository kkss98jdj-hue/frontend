import { getProductDetail } from "@/lib/api/products";
import { notFound } from "next/navigation";

interface ProductDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  try {
    const product = await getProductDetail(slug);

    return {
      title: product.name,
      description: product.description || product.name,
    };
  } catch {
    return {
      title: "Product Not Found",
    };
  }
}


export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;

  let product;
  try {
    product = await getProductDetail(slug);
  } catch {
    notFound();
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid gap-10 md:grid-cols-2">
        {/* IMAGE SECTION */}
        <div className="space-y-4">
          {product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full rounded-lg border"
            />
          ) : (
            <div className="h-64 bg-gray-100 rounded" />
          )}
        </div>

        {/* INFO SECTION */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {product.name}
          </h1>

          <p
            className={`mt-2 text-sm font-medium ${
              product.in_stock ? "text-green-700" : "text-red-600"
            }`}
          >
            {product.in_stock ? "In Stock" : "Out of Stock"}
          </p>

          {product.description && (
            <p className="mt-6 text-gray-700">
              {product.description}
            </p>
          )}

          {/* ACTION */}
          <div className="mt-8">
            <button
              disabled={!product.in_stock}
              className={`rounded-md px-6 py-3 text-white ${
                product.in_stock
                  ? "bg-green-700 hover:bg-green-800"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* EXTRA DETAILS */}
      <div className="mt-16 space-y-6">
        {product.benefits && (
          <section>
            <h2 className="text-xl font-semibold">Benefits</h2>
            <p className="mt-2 text-gray-700">{product.benefits}</p>
          </section>
        )}

        {product.ingredients && (
          <section>
            <h2 className="text-xl font-semibold">Ingredients</h2>
            <p className="mt-2 text-gray-700">{product.ingredients}</p>
          </section>
        )}

        {product.storage_instructions && (
          <section>
            <h2 className="text-xl font-semibold">
              Storage Instructions
            </h2>
            <p className="mt-2 text-gray-700">
              {product.storage_instructions}
            </p>
          </section>
        )}
      </div>
    </section>
  );
}
