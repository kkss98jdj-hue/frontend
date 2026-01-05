import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b">
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-green-700">
          Beejveda
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/products" className="text-gray-700 hover:text-green-700">
            Products
          </Link>
          <Link href="/about" className="text-gray-700 hover:text-green-700">
            About
          </Link>
          <Link href="/contact" className="text-gray-700 hover:text-green-700">
            Contact
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link href="/cart" className="text-gray-700 hover:text-green-700">
            Cart
          </Link>
          <Link
            href="/login"
            className="rounded-md bg-green-700 px-4 py-2 text-sm text-white hover:bg-green-800"
          >
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}
