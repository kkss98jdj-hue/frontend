"use client";

import { useState, useEffect } from "react";
import Modal from "@/app/components/shared/Modal";
import { toast } from "@/app/hooks/use-toast";
import { getAdminProducts } from "@/lib/api/admin";
import { Package, Calendar, DollarSign, Hash } from "lucide-react";

interface AddInventoryModalProps {
  token: string;
  onClose: () => void;
  onSuccess: () => void;
  productId?: string; // Optional: pre-select a product
}

interface Product {
  id: string;
  name: string;
  category_id: string;
}

export default function AddInventoryModal({
  token,
  onClose,
  onSuccess,
  productId,
}: AddInventoryModalProps) {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [formData, setFormData] = useState({
    product_id: productId || "",
    quantity: "",
    price: "",
    discount_percent: "0",
    production_date: "",
    expiry_date: "",
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const productsData = await getAdminProducts(token);
      setProducts(productsData);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load products",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/admin/products/${formData.product_id}/inventory`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            quantity: parseInt(formData.quantity),
            price: parseFloat(formData.price),
            discount_percent: parseInt(formData.discount_percent) || 0,
            production_date: formData.production_date || undefined,
            expiry_date: formData.expiry_date,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add inventory");
      }

      toast({
        title: "Success",
        description: "Inventory added successfully",
      });

      onSuccess();
      onClose();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add inventory",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Calculate tomorrow's date for min expiry date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minExpiryDate = tomorrow.toISOString().split("T")[0];

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title="Add Inventory Batch"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Product Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Product
          </label>
          <div className="relative">
            <select
              name="product_id"
              value={formData.product_id}
              onChange={handleChange}
              required
              disabled={!!productId}
              className="input-field pl-10"
            >
              <option value="">Select a product</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <Package className="h-5 w-5 text-gray-400" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Quantity */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantity
            </label>
            <div className="relative">
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                required
                min="1"
                placeholder="e.g., 100"
                className="input-field pl-10"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <Hash className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price (₹)
            </label>
            <div className="relative">
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                placeholder="e.g., 299.99"
                className="input-field pl-10"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <DollarSign className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Discount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Discount (%)
            </label>
            <input
              type="number"
              name="discount_percent"
              value={formData.discount_percent}
              onChange={handleChange}
              min="0"
              max="100"
              placeholder="0"
              className="input-field"
            />
          </div>

          {/* Production Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Production Date
            </label>
            <div className="relative">
              <input
                type="date"
                name="production_date"
                value={formData.production_date}
                onChange={handleChange}
                max={new Date().toISOString().split("T")[0]}
                className="input-field pl-10"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Expiry Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Expiry Date *
            </label>
            <div className="relative">
              <input
                type="date"
                name="expiry_date"
                value={formData.expiry_date}
                onChange={handleChange}
                required
                min={minExpiryDate}
                className="input-field pl-10"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-amber-800 mb-2">
            Batch Summary
          </h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="text-amber-700">Quantity:</div>
            <div className="text-amber-900 font-medium">
              {formData.quantity || "0"} units
            </div>
            <div className="text-amber-700">Price per unit:</div>
            <div className="text-amber-900 font-medium">
              ₹{formData.price || "0.00"}
            </div>
            <div className="text-amber-700">Total Value:</div>
            <div className="text-amber-900 font-medium">
              ₹{(
                (parseFloat(formData.price) || 0) *
                (parseInt(formData.quantity) || 0)
              ).toFixed(2)}
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={
              loading ||
              !formData.product_id ||
              !formData.quantity ||
              !formData.price ||
              !formData.expiry_date
            }
          >
            {loading ? (
              <>
                <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin mr-2" />
                Adding...
              </>
            ) : (
              "Add Inventory"
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
}