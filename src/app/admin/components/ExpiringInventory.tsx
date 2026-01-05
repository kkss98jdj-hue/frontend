"use client";

import { useState } from "react";
import { Clock, AlertTriangle, ChevronRight } from "lucide-react";
import { InventoryBatch } from "@/lib/api/admin";
import Link from "next/link";

interface ExpiringInventoryProps {
  expiringItems: InventoryBatch[];
  token: string;
}

export default function ExpiringInventory({ expiringItems, token }: ExpiringInventoryProps) {
  const [expanded, setExpanded] = useState(false);

  // Calculate days until expiry
  const calculateDaysUntilExpiry = (expiryDate: string) => {
    const expiry = new Date(expiryDate);
    const today = new Date();
    const diffTime = expiry.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Sort by expiry date (soonest first)
  const sortedItems = [...expiringItems].sort((a, b) => {
    const daysA = calculateDaysUntilExpiry(a.expiry_date);
    const daysB = calculateDaysUntilExpiry(b.expiry_date);
    return daysA - daysB;
  });

  // Take only top items if not expanded
  const displayItems = expanded ? sortedItems : sortedItems.slice(0, 3);

  if (expiringItems.length === 0) {
    return (
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-green-100 p-3 rounded-lg">
              <Clock className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">No Expiring Inventory</h3>
              <p className="mt-1 text-sm text-gray-500">
                All inventory items are good for more than 7 days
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
            <div className="flex-shrink-0 bg-amber-100 p-3 rounded-lg">
              <Clock className="h-6 w-6 text-amber-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Expiring Soon</h3>
              <p className="mt-1 text-sm text-gray-500">
                {expiringItems.length} items expiring within 7 days
              </p>
            </div>
          </div>
          {expiringItems.length > 3 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-sm font-medium text-organic-600 hover:text-organic-500"
            >
              {expanded ? "Show Less" : `View All (${expiringItems.length})`}
            </button>
          )}
        </div>

        <div className="mt-6 flow-root">
          <ul role="list" className="-my-5 divide-y divide-gray-200">
            {displayItems.map((item) => {
              const daysUntilExpiry = calculateDaysUntilExpiry(item.expiry_date);
              const isCritical = daysUntilExpiry <= 3;
              const isWarning = daysUntilExpiry <= 7 && daysUntilExpiry > 3;

              return (
                <li key={item.id} className="py-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className={`p-2 rounded-lg ${
                        isCritical ? 'bg-red-100' : isWarning ? 'bg-amber-100' : 'bg-green-100'
                      }`}>
                        <AlertTriangle className={`h-5 w-5 ${
                          isCritical ? 'text-red-600' : isWarning ? 'text-amber-600' : 'text-green-600'
                        }`} />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          Product ID: {item.product_id}
                        </p>
                        <div className="flex items-center space-x-2">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                            isCritical 
                              ? 'bg-red-100 text-red-800'
                              : isWarning 
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-green-100 text-green-800'
                          }`}>
                            {daysUntilExpiry === 0 
                              ? 'Today' 
                              : daysUntilExpiry === 1 
                                ? '1 day' 
                                : `${daysUntilExpiry} days`
                            }
                          </span>
                        </div>
                      </div>
                      <div className="mt-1 flex items-center justify-between">
                        <p className="text-sm text-gray-500">
                          Quantity: {item.quantity} units
                        </p>
                        <p className="text-sm text-gray-500">
                          Expires: {new Date(item.expiry_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div>
                      <Link
                        href={`/admin/products/${item.product_id}?tab=inventory`}
                        className="inline-flex items-center text-organic-600 hover:text-organic-900"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {!expanded && expiringItems.length > 3 && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setExpanded(true)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
            >
              View {expiringItems.length - 3} more items
              <ChevronRight className="ml-2 h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}