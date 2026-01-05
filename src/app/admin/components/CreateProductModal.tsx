// app/admin/components/CreateProductModal.tsx
"use client";

import { useState, useEffect } from "react";
import Modal from "@/app/components/shared/Modal";
import { toast } from "@/app/hooks/use-toast";
import { createProduct, getAdminCategories } from "@/lib/api/admin";
import { Package, Tag, Hash } from "lucide-react";

interface CreateProductModalProps {
  open: boolean;
  token: string;
  onClose: () => void;
  onSuccess: () => void;
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default function CreateProductModal({
  open,
  token,
  onClose,
  onSuccess,
}: CreateProductModalProps) {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    category_id: "",
    is_featured: false,
  });

  // Load categories only when modal opens
  useEffect(() => {
    if (open && categories.length === 0) {
      loadCategories();
    }
  }, [open]);

  const loadCategories = async () => {
    try {
      const data = await getAdminCategories(token);
      setCategories(data);
    } catch {
      toast({
        title: "Error",
        description: "Failed to load categories",
        variant: "destructive",
      });
    }
  };

  const generateSlug = (name: string) =>
    name.toLowerCase().replace(/[^\w\s]/gi, "").replace(/\s+/g, "-");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createProduct(token, {
        name: formData.name,
        slug: formData.slug || generateSlug(formData.name),
        category_id: formData.category_id,
        is_featured: formData.is_featured,
      });

      toast({
        title: "Success",
        description: "Product created successfully",
      });

      onSuccess();
      setFormData({
        name: "",
        slug: "",
        category_id: "",
        is_featured: false,
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create product",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value,
    }));
  };

  return (
    <Modal
      isOpen={open}
      onClose={onClose}
      title="Create New Product"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Product Name */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Product Name *
          </label>
          <div className="relative">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="input-field pl-10"
            />
            <Package className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
        </div>

        {/* Slug */}
        <div>
          <label className="block text-sm font-medium mb-1">
            URL Slug
          </label>
          <div className="relative">
            <input
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              className="input-field pl-10"
            />
            <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Category *
          </label>
          <div className="relative">
            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              required
              className="input-field pl-10"
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
        </div>

        {/* Featured */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="is_featured"
            checked={formData.is_featured}
            onChange={handleChange}
          />
          <span className="text-sm">Mark as featured</span>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t">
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
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Product"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
