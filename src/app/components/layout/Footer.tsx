export default function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="mx-auto max-w-7xl px-4 py-10 grid gap-8 md:grid-cols-3">
        {/* Brand */}
        <div>
          <h3 className="text-lg font-semibold text-green-700">
            Beejveda
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            Fresh organic mushrooms and natural products delivered with care.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-medium mb-2">Quick Links</h4>
          <ul className="space-y-1 text-sm text-gray-600">
            <li>Products</li>
            <li>About Us</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Trust */}
        <div>
          <h4 className="font-medium mb-2">Why Beejveda?</h4>
          <p className="text-sm text-gray-600">
            100% organic · Fresh harvest · Quality tested
          </p>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 py-4">
        © {new Date().getFullYear()} Beejveda. All rights reserved.
      </div>
    </footer>
  );
}
