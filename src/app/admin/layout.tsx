import { cookies } from "next/headers";
import { requireAdmin } from "@/lib/auth/admin";
import Link from "next/link";
import { 
  Home, 
  Package, 
  Tag,
  LogOut
} from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Simple Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-organic-500 to-organic-600" />
                <span className="ml-3 text-xl font-bold text-gray-900">
                  Organic Store
                </span>
                <span className="ml-2 px-2 py-1 text-xs font-medium rounded-full bg-organic-100 text-organic-800">
                  Admin
                </span>
              </div>
            </div>
            
            <div className="flex items-center">
              <form action="/api/logout" method="POST">
                <button
                  type="submit"
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-gray-700 hover:text-gray-900 focus:outline-none"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </button>
              </form>
            </div>
          </div>
          
          {/* Simple Navigation */}
          <div className="border-t border-gray-200">
            <nav className="flex space-x-8">
              <Link
                href="/admin"
                className="border-b-2 border-transparent hover:border-organic-500 hover:text-organic-600 py-4 px-1 text-sm font-medium text-gray-500 hover:text-gray-700"
              >
                <Home className="inline-block h-4 w-4 mr-2" />
                Dashboard
              </Link>
              <Link
                href="/admin/categories"
                className="border-b-2 border-transparent hover:border-organic-500 hover:text-organic-600 py-4 px-1 text-sm font-medium text-gray-500 hover:text-gray-700"
              >
                <Tag className="inline-block h-4 w-4 mr-2" />
                Categories
              </Link>
              <Link
                href="/admin/products"
                className="border-b-2 border-transparent hover:border-organic-500 hover:text-organic-600 py-4 px-1 text-sm font-medium text-gray-500 hover:text-gray-700"
              >
                <Package className="inline-block h-4 w-4 mr-2" />
                Products
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}