import { getProducts } from "@/lib/api/products";

interface ProductsPageProps {
  searchParams: {
    page?: string;
    category?: string;
    q?: string;
  };
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const page = Number(searchParams.page) || 1;
  const category = searchParams.category;
  const q = searchParams.q;

  const products = await getProducts({
    page,
    category,
    q,
    limit: 12,
  });

  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">
        Products
      </h1>

      {/* GRID */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
        {products.map((product) => (
          <a
            key={product.id}
            href={`/products/${product.slug}`}
            className="rounded-lg border bg-white p-4 hover:shadow-sm transition"
          >
            {/* IMAGE */}
            <div className="h-40 bg-gray-100 rounded mb-4 overflow-hidden">
              {product.image && (
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            {/* INFO */}
            <h3 className="font-medium">{product.name}</h3>

            {product.discount_percent > 0 && (
              <p className="text-sm text-green-700">
                {product.discount_percent}% OFF
              </p>
            )}

            {!product.in_stock && (
              <p className="text-sm text-red-600">
                Out of stock
              </p>
            )}
          </a>
        ))}
      </div>

      {/* PAGINATION (simple, backend-driven) */}
      <div className="mt-12 flex justify-center gap-4">
        {page > 1 && (
          <a
            href={`/products?page=${page - 1}`}
            className="px-4 py-2 border rounded"
          >
            Previous
          </a>
        )}

        {/* If we got full page, assume next page exists */}
        {products.length === 12 && (
          <a
            href={`/products?page=${page + 1}`}
            className="px-4 py-2 border rounded"
          >
            Next
          </a>
        )}
      </div>
    </section>
  );
}
