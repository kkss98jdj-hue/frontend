"use client";

import { useState } from "react";
import { Bell, Search, Menu, X } from "lucide-react";
import CreateProductModal from "@/app/admin/components/CreateProductModal";
import CreateCategoryModal from "@/app/admin/components/CreateCategoryModal";

interface AdminHeaderProps {
  token: string;
}

export default function AdminHeader({ token }: AdminHeaderProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);

  return (
    <>
      <div className="sticky top-0 z-10 flex-shrink-0 flex h-16 bg-white border-b border-gray-200">
        <button
          type="button"
          className="px-4 border-r border-gray-200 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-organic-500 md:hidden"
          onClick={() => setSidebarOpen(true)}
        >
          <span className="sr-only">Open sidebar</span>
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
        <div className="flex-1 px-4 flex justify-between">
          <div className="flex-1 flex">
            <div className="w-full flex md:ml-0">
              <label htmlFor="search-field" className="sr-only">
                Search
              </label>
              <div className="relative w-full text-gray-400 focus-within:text-gray-600">
                <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none">
                  <Search className="h-5 w-5" aria-hidden="true" />
                </div>
                <input
                  id="search-field"
                  className="block w-full h-full pl-8 pr-3 py-2 border-transparent text-gray-900 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-0 focus:border-transparent sm:text-sm"
                  placeholder="Search products, orders, customers..."
                  type="search"
                  name="search"
                />
              </div>
            </div>
          </div>
          <div className="ml-4 flex items-center md:ml-6 space-x-3">
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
              onClick={() => setShowCategoryModal(true)}
            >
              <span className="sr-only">Add Category</span>
              <span className="px-3 py-1.5 text-sm font-medium rounded-md bg-organic-50 text-organic-700 hover:bg-organic-100">
                + Category
              </span>
            </button>
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
              onClick={() => setShowProductModal(true)}
            >
              <span className="sr-only">Add Product</span>
              <span className="px-3 py-1.5 text-sm font-medium rounded-md bg-organic-500 text-white hover:bg-organic-600">
                + Product
              </span>
            </button>
            <button
              type="button"
              className="p-2 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
            >
              <span className="sr-only">View notifications</span>
              <Bell className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
          <div className="relative flex-1 flex flex-col max-w-xs w-full pt-5 pb-4 bg-white">
            <div className="absolute top-0 right-0 -mr-12 pt-2">
              <button
                type="button"
                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                onClick={() => setSidebarOpen(false)}
              >
                <span className="sr-only">Close sidebar</span>
                <X className="h-6 w-6 text-white" aria-hidden="true" />
              </button>
            </div>
            {/* Mobile sidebar content */}
            <div className="flex-shrink-0 flex items-center px-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-organic-500 to-organic-600" />
              <span className="ml-3 text-xl font-bold text-gray-900">
                Organic Store
              </span>
            </div>
            <div className="mt-5 flex-1 h-0 overflow-y-auto">
              <nav className="px-2 space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      className="group flex items-center px-2 py-2 text-base font-medium rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    >
                      <Icon className="mr-4 h-6 w-6 text-gray-400 group-hover:text-gray-500" />
                      {item.name}
                    </a>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {showProductModal && (
        <CreateProductModal
          token={token}
          onClose={() => setShowProductModal(false)}
          onSuccess={() => {
            setShowProductModal(false);
            window.location.reload();
          }}
        />
      )}
      {showCategoryModal && (
        <CreateCategoryModal
          token={token}
          onClose={() => setShowCategoryModal(false)}
          onSuccess={() => {
            setShowCategoryModal(false);
            window.location.reload();
          }}
        />
      )}
    </>
  );
}