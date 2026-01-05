// app/admin/products/ProductsClient.tsx
"use client";

import { useState } from "react";
import { Plus, RefreshCw, Package, Search } from "lucide-react";
import ProductsTable from "@/app/admin/components/ProductsTable";
import ProductModal from "./ProductModal";
import { toast } from "@/app/hooks/use-toast";

export default function ProductsClient({ products, categories, token }: any) {
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");

  const refresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      window.location.reload();
      setIsRefreshing(false);
    }, 500);
  };

  const filteredProducts = products.filter((product: any) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) ||
                         product.slug.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" ? true : 
                         filter === "active" ? product.is_active : 
                         !product.is_active;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Products Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your products, variants, inventory, and pricing
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={refresh}
            disabled={isRefreshing}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            onClick={() => {
              setSelectedProduct(null);
              setOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search products by name or slug..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium ${filter === "all" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            All Products
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium ${filter === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            Active
          </button>
          <button
            onClick={() => setFilter("inactive")}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium ${filter === "inactive" ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            Inactive
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center">
            <div className="rounded-full bg-blue-100 p-2">
              <Package className="h-5 w-5 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Products</p>
              <p className="text-2xl font-semibold text-gray-900">{products.length}</p>
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center">
            <div className="rounded-full bg-green-100 p-2">
              <Package className="h-5 w-5 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active Products</p>
              <p className="text-2xl font-semibold text-gray-900">
                {products.filter((p: any) => p.is_active).length}
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center">
            <div className="rounded-full bg-amber-100 p-2">
              <Package className="h-5 w-5 text-amber-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Featured Products</p>
              <p className="text-2xl font-semibold text-gray-900">
                {products.filter((p: any) => p.is_featured).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
        <ProductsTable
          products={filteredProducts}
          categories={categories}
          token={token}
          onEdit={(product: any) => {
            setSelectedProduct(product);
            setOpen(true);
          }}
        />
      </div>

      {/* Modal */}
      <ProductModal
        open={open}
        onClose={() => {
          setOpen(false);
          setTimeout(() => setSelectedProduct(null), 300);
        }}
        product={selectedProduct}
        categories={categories}
        token={token}
      />
    </div>
  );
}