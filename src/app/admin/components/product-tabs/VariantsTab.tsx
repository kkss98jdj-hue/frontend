"use client";

import { useState } from "react";
import { ProductVariant } from "@/lib/api/admin";
import { toast } from "@/app/hooks/use-toast";
import { 
  Package, 
  Plus, 
  Edit2, 
  Trash2,
  Scale,
  DollarSign,
  Hash
} from "lucide-react";
import Modal from "@/components/shared/Modal";

interface VariantsTabProps {
  productId: string;
  variants: ProductVariant[];
  token: string;
}

export default function VariantsTab({ productId, variants, token }: VariantsTabProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDeleteVariant = async (variantId: string) => {
    if (!confirm("Are you sure you want to delete this variant?")) return;

    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/admin/products/variants/${variantId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) throw new Error("Failed to delete variant");

      toast({
        title: "Success",
        description: "Variant deleted successfully",
      });

      window.location.reload();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete variant",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg font-medium text-gray-900">Product Variants</h2>
          <p className="text-sm text-gray-500">Manage different sizes and packages</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-organic-600 hover:bg-organic-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Variant
        </button>
      </div>

      {variants.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
          <Package className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No variants</h3>
          <p className="mt-1 text-sm text-gray-500">
            Get started by creating a product variant
          </p>
          <div className="mt-6">
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-organic-600 hover:bg-organic-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add First Variant
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {variants.map((variant) => (
              <li key={variant.id}>
                <div className="px-4 py-4 flex items-center sm:px-6">
                  <div className="min-w-0 flex-1 flex items-center">
                    <div className="flex-shrink-0">
                      <div className="bg-organic-50 p-3 rounded-lg">
                        <Package className="h-6 w-6 text-organic-600" />
                      </div>
                    </div>
                    <div className="min-w-0 flex-1 px-4">
                      <div>
                        <div className="flex items-center">
                          <p className="text-sm font-medium text-organic-600 truncate">
                            {variant.name}
                          </p>
                          {!variant.is_active && (
                            <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                              Inactive
                            </span>
                          )}
                        </div>
                        <div className="mt-2 grid grid-cols-3 gap-4">
                          <div className="flex items-center text-sm text-gray-500">
                            <Scale className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                            {variant.weight_grams}g
                          </div>
                          <div className="flex items-center text-sm text-gray-500">
                            <DollarSign className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                            ₹{variant.price}
                          </div>
                          <div className="flex items-center text-sm text-gray-500">
                            <Hash className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                            {variant.available_stock || 0} in stock
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {/* Implement edit */}}
                      className="text-organic-600 hover:text-organic-900 p-2 rounded hover:bg-organic-50"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteVariant(variant.id)}
                      disabled={loading}
                      className="text-red-600 hover:text-red-900 p-2 rounded hover:bg-red-50 disabled:opacity-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Add Variant Modal */}
      {showAddModal && (
        <AddVariantModal
          productId={productId}
          token={token}
          onClose={() => setShowAddModal(false)}
          onSuccess={() => {
            setShowAddModal(false);
            window.location.reload();
          }}
        />
      )}
    </div>
  );
}

// Simple AddVariantModal component
function AddVariantModal({ productId, token, onClose, onSuccess }: any) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    weight_grams: "",
    price: "",
    sku: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/admin/products/${productId}/variants`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: formData.name,
            weight_grams: parseFloat(formData.weight_grams),
            price: parseFloat(formData.price),
            sku: formData.sku || undefined,
          }),
        }
      );

      if (!response.ok) throw new Error("Failed to create variant");

      toast({
        title: "Success",
        description: "Variant created successfully",
      });

      onSuccess();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create variant",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Add Product Variant" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Variant Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="input-field mt-1"
            placeholder="e.g., 250g, 500g, 1kg"
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Weight (grams)</label>
            <input
              type="number"
              value={formData.weight_grams}
              onChange={(e) => setFormData({ ...formData, weight_grams: e.target.value })}
              className="input-field mt-1"
              placeholder="250"
              min="1"
              step="0.01"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Price (₹)</label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="input-field mt-1"
              placeholder="299.99"
              min="0"
              step="0.01"
              required
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">SKU (Optional)</label>
          <input
            type="text"
            value={formData.sku}
            onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
            className="input-field mt-1"
            placeholder="PROD-250G-001"
          />
        </div>
        <div className="flex justify-end space-x-3 pt-4">
          <button type="button" onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Adding..." : "Add Variant"}
          </button>
        </div>
      </form>
    </Modal>
  );
}