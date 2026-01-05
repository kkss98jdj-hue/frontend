"use client";

import { useState } from "react";
import { AlertTriangle, Package, ChevronRight } from "lucide-react";
import Link from "next/link";

interface LowStockAlertProps {
  lowStockCount: number;
  token: string;
}

// This is a simplified version - you'll need to fetch actual low stock items
export default function LowStockAlert({ lowStockCount, token }: LowStockAlertProps) {
  const [expanded, setExpanded] = useState(false);

  // Mock data - replace with actual API call to get low stock items
  const lowStockItems = [
    { id: "1", name: "Organic Almonds", stock: 5, variant: "500g" },
    { id: "2", name: "Organic Cashews", stock: 3, variant: "250g" },
    { id: "3", name: "Organic Walnuts", stock: 8, variant: "1kg" },
  ];

  const displayItems = expanded ? lowStockItems : lowStockItems.slice(0, 3);

  if (lowStockCount === 0) {
    return (
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-green-100 p-3 rounded-lg">
              <Package className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Stock Levels Good</h3>
              <p className="mt-1 text-sm text-gray-500">
                All products have sufficient stock
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-red-100 p-3 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Low Stock Alert</h3>
              <p className="mt-1 text-sm text-gray-500">
                {lowStockCount} products with low stock
              </p>
            </div>
          </div>
          {lowStockItems.length > 3 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-sm font-medium text-organic-600 hover:text-organic-500"
            >
              {expanded ? "Show Less" : `View All (${lowStockItems.length})`}
            </button>
          )}
        </div>

        <div className="mt-6 flow-root">
          <ul role="list" className="-my-5 divide-y divide-gray-200">
            {displayItems.map((item) => (
              <li key={item.id} className="py-4">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="bg-red-100 p-2 rounded-lg">
                      <Package className="h-5 w-5 text-red-600" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {item.name}
                      </p>
                      <div className="flex items-center space-x-2">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          {item.stock} units
                        </span>
                      </div>
                    </div>
                    <div className="mt-1">
                      <p className="text-sm text-gray-500">
                        Variant: {item.variant}
                      </p>
                    </div>
                  </div>
                  <div>
                    <Link
                      href={`/admin/products/${item.id}?tab=inventory`}
                      className="inline-flex items-center text-organic-600 hover:text-organic-900"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {!expanded && lowStockItems.length > 3 && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setExpanded(true)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
            >
              View {lowStockItems.length - 3} more items
              <ChevronRight className="ml-2 h-4 w-4" />
            </button>
          </div>
        )}

        <div className="mt-6">
          <Link
            href="/admin/products?status=active"
            className="w-full flex justify-center items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-organic-600 hover:bg-organic-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
          >
            Manage All Products
            <ChevronRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}