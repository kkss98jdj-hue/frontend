import { cookies } from "next/headers";
import { getDashboardStats } from "@/lib/api/admin";
import Link from "next/link";
import { 
  Package, 
  Tag, 
  TrendingUp, 
  AlertTriangle,
  Plus,
  ArrowRight
} from "lucide-react";

export default async function AdminDashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    throw new Error("Not authenticated");
  }

  try {
    const stats = await getDashboardStats(token);

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <div className="flex space-x-3">
            <Link
              href="/admin/categories"
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              <Tag className="h-4 w-4 mr-2" />
              Manage Categories
            </Link>
            <Link
              href="/admin/products"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-organic-600 hover:bg-organic-700"
            >
              <Package className="h-4 w-4 mr-2" />
              Manage Products
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg">
                <Package className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">Total Products</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.total_products}</p>
                <p className="text-sm text-green-600">{stats.active_products} active</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Tag className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">Categories</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.total_categories}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="bg-amber-100 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-amber-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">Inventory Value</p>
                <p className="text-2xl font-semibold text-gray-900">₹{stats.total_inventory_value.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="bg-red-100 p-3 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">Low Stock</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.low_stock_items}</p>
                <p className="text-sm text-red-600">Needs attention</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Quick Actions</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/admin/products?action=create"
                className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-organic-500 hover:bg-organic-50 transition-colors"
              >
                <Plus className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <h3 className="text-sm font-medium text-gray-900">Add Product</h3>
                <p className="text-xs text-gray-500 mt-1">Create new product</p>
              </Link>

              <Link
                href="/admin/categories?action=create"
                className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-organic-500 hover:bg-organic-50 transition-colors"
              >
                <Tag className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <h3 className="text-sm font-medium text-gray-900">Add Category</h3>
                <p className="text-xs text-gray-500 mt-1">Create new category</p>
              </Link>

              <Link
                href="/admin/products"
                className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-organic-500 hover:bg-organic-50 transition-colors"
              >
                <Package className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <h3 className="text-sm font-medium text-gray-900">Manage All</h3>
                <p className="text-xs text-gray-500 mt-1">View all products</p>
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Products */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-lg font-medium text-gray-900">Recent Products</h2>
            <Link
              href="/admin/products"
              className="text-sm text-organic-600 hover:text-organic-500 flex items-center"
            >
              View all
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          <div className="p-6 text-center text-gray-500">
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-2" />
            <p>Products will appear here</p>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex">
          <AlertTriangle className="h-5 w-5 text-red-400" />
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Error loading dashboard</h3>
            <p className="text-sm text-red-700">Please check your connection</p>
          </div>
        </div>
      </div>
    );
  }
}