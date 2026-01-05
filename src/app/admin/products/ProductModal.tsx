// app/admin/products/ProductModal.tsx - CORRECTED
"use client";

import { useState } from "react";
import { X, Package, ChevronRight } from "lucide-react";
import ProductBasicTab from "./tabs/ProductBasicTab";
import ProductDescriptionTab from "./tabs/ProductDescriptionTab";
import ProductImagesTab from "./tabs/ProductImagesTab";
import ProductVariantsTab from "./tabs/ProductVariantsTab";
import ProductInventoryTab from "./tabs/ProductInventoryTab";

const TABS = ["Basic", "Description", "Images", "Variants", "Inventory"];

export default function ProductModal({ open, onClose, product, categories, token }: any) {
  const [activeTab, setActiveTab] = useState("Basic");
  const productId = product?.id;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-end justify-center p-4 text-center sm:block sm:p-0">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        />

        <span className="hidden sm:inline-block sm:h-screen sm:align-middle" aria-hidden="true">
          &#8203;
        </span>

        {/* Main Modal with Vertical Scroll */}
        <div className="relative inline-block transform overflow-hidden rounded-lg bg-white text-left align-bottom shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-4xl sm:align-middle">
          {/* Header */}
          <div className="sticky top-0 z-10 border-b border-gray-200 bg-white px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold leading-6 text-gray-900">
                  {product ? "Edit Product" : "Create New Product"}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {product ? "Update product details" : "Add a new product to your store"}
                </p>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            {/* Tabs Navigation */}
            <div className="mt-4">
              <div className="flex space-x-1 overflow-x-auto border-b border-gray-200">
                {TABS.map((tab) => (
                  <button
                    key={tab}
                    disabled={!productId && tab !== "Basic"}
                    onClick={() => setActiveTab(tab)}
                    className={`relative flex items-center whitespace-nowrap px-4 py-2.5 text-sm font-medium ${
                      activeTab === tab
                        ? "text-blue-600"
                        : "text-gray-500 hover:text-gray-700"
                    } disabled:opacity-40 disabled:cursor-not-allowed`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Scrollable Content Area */}
          <div className="max-h-[calc(100vh-16rem)] overflow-y-auto px-6 py-4">
            <div className="min-h-[400px]">
              {activeTab === "Basic" && (
                <ProductBasicTab
                  token={token}
                  categories={categories}
                  product={product}
                  onSuccess={onClose}
                />
              )}

              {!productId && activeTab !== "Basic" && (
                <div className="flex h-64 items-center justify-center">
                  <div className="text-center">
                    <Package className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">
                      Create Product First
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Please create the product to access {activeTab.toLowerCase()} settings
                    </p>
                    <button
                      onClick={() => setActiveTab("Basic")}
                      className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                      Go to Basic Info
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {productId && activeTab === "Description" && (
                <ProductDescriptionTab token={token} productId={productId} />
              )}
              {productId && activeTab === "Images" && (
                <ProductImagesTab token={token} productId={productId} />
              )}
              {productId && activeTab === "Variants" && (
                <ProductVariantsTab token={token} productId={productId} />
              )}
              {productId && activeTab === "Inventory" && (
                <ProductInventoryTab token={token} productId={productId} />
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 border-t border-gray-200 bg-white px-6 py-4">
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Cancel
              </button>
              {activeTab === "Basic" && (
                <button
                  type="submit"
                  form="product-basic-form"
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  {product ? "Update Product" : "Create Product"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}