"use client";

import { useState } from "react";
import { Package, Plus, Download, Upload } from "lucide-react";
import CreateProductModal from "./CreateProductModal";

interface ProductsHeaderProps {
  productCount: number;
  token: string;
}

export default function ProductsHeader({ productCount, token }: ProductsHeaderProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <>
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center">
            <div className="bg-organic-50 p-3 rounded-lg">
              <Package className="h-6 w-6 text-organic-600" />
            </div>
            <div className="ml-4">
              <h1 className="text-2xl font-semibold text-gray-900">Products</h1>
              <p className="mt-1 text-sm text-gray-500">
                Manage your organic store products and inventory
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-4 flex md:mt-0 md:ml-4 space-x-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500">
            <Upload className="h-4 w-4 mr-2" />
            Import
          </button>
          
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500">
            <Download className="h-4 w-4 mr-2" />
            Export
          </button>
          
          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-organic-600 hover:bg-organic-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </button>
        </div>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-700">
          Showing <span className="font-medium">{productCount}</span> products
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <span>Sort by:</span>
          <select className="border-0 bg-transparent focus:ring-0">
            <option>Newest</option>
            <option>Name A-Z</option>
            <option>Name Z-A</option>
            <option>Recently Updated</option>
          </select>
        </div>
      </div>

      {/* Create Product Modal */}
      {showCreateModal && (
        <CreateProductModal
          token={token}
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false);
            window.location.reload();
          }}
        />
      )}
    </>
  );
}