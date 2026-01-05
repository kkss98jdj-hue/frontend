export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-green-50">
        <div className="mx-auto max-w-7xl px-4 py-20 grid gap-10 md:grid-cols-2 items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">
              Fresh Organic Mushrooms,
              <br />
              <span className="text-green-700">Naturally Grown</span>
            </h1>

            <p className="mt-6 text-gray-600 max-w-lg">
              Farm-fresh organic mushrooms and wellness products, cultivated
              with care and delivered directly to your doorstep.
            </p>

            <div className="mt-8">
              <a
                href="/products"
                className="inline-block rounded-md bg-green-700 px-6 py-3 text-white hover:bg-green-800"
              >
                Shop Now
              </a>
            </div>
          </div>

          {/* Placeholder image */}
          <div className="h-64 rounded-lg bg-green-100 flex items-center justify-center">
            <span className="text-green-700 font-medium">
              Hero Image
            </span>
          </div>
        </div>
      </section>
      {/* CATEGORIES */}
<section className="mx-auto max-w-7xl px-4 py-16">
  <h2 className="text-2xl font-semibold text-gray-900">
    Shop by Category
  </h2>

  <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
    {["Fresh Mushrooms", "Powders", "Supplements", "Grow Kits"].map(
      (category) => (
        <div
          key={category}
          className="rounded-lg border p-6 text-center hover:shadow-sm transition"
        >
          <div className="h-20 bg-gray-100 rounded mb-4" />
          <h3 className="font-medium">{category}</h3>
        </div>
      )
    )}
  </div>
</section>

{/* FEATURED PRODUCTS */}
<section className="bg-gray-50">
  <div className="mx-auto max-w-7xl px-4 py-16">
    <h2 className="text-2xl font-semibold text-gray-900">
      Featured Products
    </h2>

    <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          className="rounded-lg border bg-white p-4 hover:shadow-sm transition"
        >
          <div className="h-40 bg-gray-100 rounded mb-4" />
          <h3 className="font-medium">
            Organic Mushroom Product
          </h3>
          <p className="mt-1 text-sm text-gray-600">
            ₹499
          </p>
        </div>
      ))}
    </div>
  </div>
</section>


    </>
  );
}
