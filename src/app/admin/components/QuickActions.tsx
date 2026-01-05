"use client";

import { useState } from "react";
import { Plus, Package, Tag, TrendingUp } from "lucide-react";
import CreateProductModal from "./CreateProductModal";
import CreateCategoryModal from "./CreateCategoryModal";
import AddInventoryModal from "./AddInventoryModal";

interface QuickActionsProps {
  token: string;
}

export default function QuickActions({ token }: QuickActionsProps) {
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showInventoryModal, setShowInventoryModal] = useState(false);

  const actions = [
    {
      name: "Add Product",
      description: "Create new organic product",
      icon: Package,
      color: "bg-green-50 text-green-700",
      hoverColor: "bg-green-100",
      onClick: () => setShowProductModal(true),
    },
    {
      name: "Add Category",
      description: "Create product category",
      icon: Tag,
      color: "bg-blue-50 text-blue-700",
      hoverColor: "bg-blue-100",
      onClick: () => setShowCategoryModal(true),
    },
    {
      name: "Add Inventory",
      description: "Add stock to existing products",
      icon: TrendingUp,
      color: "bg-amber-50 text-amber-700",
      hoverColor: "bg-amber-100",
      onClick: () => setShowInventoryModal(true),
    },
  ];

  return (
    <>
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900">
            Quick Actions
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {actions.map((action) => (
              <button
                key={action.name}
                onClick={action.onClick}
                className="relative rounded-lg border border-gray-200 bg-white px-6 py-5 shadow-sm flex items-center space-x-3 hover:border-gray-300 focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-organic-500 transition-colors"
              >
                <div className={`flex-shrink-0 p-3 rounded-lg ${action.color}`}>
                  <action.icon className="h-6 w-6" />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <span className="absolute inset-0" aria-hidden="true" />
                  <p className="text-sm font-medium text-gray-900">
                    {action.name}
                  </p>
                  <p className="text-sm text-gray-500 truncate">
                    {action.description}
                  </p>
                </div>
                <Plus className="h-5 w-5 text-gray-400" />
              </button>
            ))}
          </div>
        </div>
      </div>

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
      {showInventoryModal && (
        <AddInventoryModal
          token={token}
          onClose={() => setShowInventoryModal(false)}
          onSuccess={() => {
            setShowInventoryModal(false);
            window.location.reload();
          }}
        />
      )}
    </>
  );
}