"use client";

import { useState } from "react";
import { Product } from "@/lib/api/admin";
import { updateProduct } from "@/lib/api/admin";
import { toast } from "@/app/hooks/use-toast";
import { 
  Package, 
  Tag, 
  Star, 
  StarOff,
  CheckCircle,
  XCircle,
  Edit2,
  Save,
  X
} from "lucide-react";

interface OverviewTabProps {
  product: Product;
  token: string;
}

export default function OverviewTab({ product, token }: OverviewTabProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: product.name,
    slug: product.slug,
    short_description: product.short_description || "",
    is_featured: product.is_featured,
    is_active: product.is_active,
  });

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateProduct(token, product.id, {
        name: formData.name,
        slug: formData.slug,
        short_description: formData.short_description,
        is_featured: formData.is_featured,
        is_active: formData.is_active,
      });

      toast({
        title: "Success",
        description: "Product updated successfully",
      });

      setIsEditing(false);
      // Refresh the page to show updated data
      window.location.reload();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update product",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: product.name,
      slug: product.slug,
      short_description: product.short_description || "",
      is_featured: product.is_featured,
      is_active: product.is_active,
    });
    setIsEditing(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-organic-50 p-3 rounded-lg">
              <Package className="h-6 w-6 text-organic-600" />
            </div>
            <div>
              <h2 className="text-lg font-medium text-gray-900">Product Overview</h2>
              <p className="text-sm text-gray-500">Manage basic product information</p>
            </div>
          </div>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
            >
              <Edit2 className="h-4 w-4 mr-2" />
              Edit
            </button>
          ) : (
            <div className="flex space-x-2">
              <button
                onClick={handleCancel}
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
                disabled={loading}
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm leading-4 font-medium rounded-md text-white bg-organic-600 hover:bg-organic-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin mr-2" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 py-4 space-y-6">
        {/* Product Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Product Name
          </label>
          {isEditing ? (
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input-field"
            />
          ) : (
            <p className="text-gray-900 font-medium">{product.name}</p>
          )}
        </div>

        {/* Product Slug */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            URL Slug
          </label>
          {isEditing ? (
            <input
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              className="input-field"
            />
          ) : (
            <div className="flex items-center space-x-2">
              <Tag className="h-4 w-4 text-gray-400" />
              <code className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm font-mono">
                {product.slug}
              </code>
            </div>
          )}
        </div>

        {/* Short Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Short Description
          </label>
          {isEditing ? (
            <textarea
              name="short_description"
              value={formData.short_description}
              onChange={handleChange}
              rows={3}
              className="input-field"
              placeholder="Brief description for product listings..."
            />
          ) : (
            <p className="text-gray-600">
              {product.short_description || "No description provided"}
            </p>
          )}
        </div>

        {/* Status Toggles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Active Status */}
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              {formData.is_active ? (
                <CheckCircle className="h-5 w-5 text-green-500" />
              ) : (
                <XCircle className="h-5 w-5 text-red-500" />
              )}
              <div>
                <p className="text-sm font-medium text-gray-900">Active Status</p>
                <p className="text-sm text-gray-500">
                  {formData.is_active ? "Product is visible" : "Product is hidden"}
                </p>
              </div>
            </div>
            {isEditing ? (
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="is_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData(prev => ({ ...prev, is_active: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-organic-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-organic-600"></div>
              </label>
            ) : (
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                product.is_active
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {product.is_active ? 'Active' : 'Inactive'}
              </span>
            )}
          </div>

          {/* Featured Status */}
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              {formData.is_featured ? (
                <Star className="h-5 w-5 text-amber-500" />
              ) : (
                <StarOff className="h-5 w-5 text-gray-400" />
              )}
              <div>
                <p className="text-sm font-medium text-gray-900">Featured Product</p>
                <p className="text-sm text-gray-500">
                  {formData.is_featured ? "Shown on homepage" : "Regular product"}
                </p>
              </div>
            </div>
            {isEditing ? (
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="is_featured"
                  checked={formData.is_featured}
                  onChange={(e) => setFormData(prev => ({ ...prev, is_featured: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-organic-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-organic-600"></div>
              </label>
            ) : (
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                product.is_featured
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {product.is_featured ? 'Featured' : 'Standard'}
              </span>
            )}
          </div>
        </div>

        {/* Metadata */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-sm font-medium text-gray-900 mb-4">Product Metadata</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-gray-500">Product ID</p>
              <p className="text-sm font-medium text-gray-900">{product.id}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Created</p>
              <p className="text-sm font-medium text-gray-900">
                {product.created_at ? new Date(product.created_at).toLocaleDateString() : 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Last Updated</p>
              <p className="text-sm font-medium text-gray-900">
                {product.updated_at ? new Date(product.updated_at).toLocaleDateString() : 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}