// app/admin/components/CreateCategoryModal.tsx
"use client";

import { useState } from "react";
import Modal from "@/app/components/shared/Modal";
import { toast } from "@/app/hooks/use-toast";
import { createCategory } from "@/lib/api/admin";
import { Tag, Hash, FileText } from "lucide-react";

interface CreateCategoryModalProps {
  open: boolean;
  token: string;
  onClose: () => void;
  onSuccess: () => void;
}

export default function CreateCategoryModal({
  open,
  token,
  onClose,
  onSuccess,
}: CreateCategoryModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    image_url: "",
  });

  const generateSlug = (name: string) =>
    name.toLowerCase().replace(/[^\w\s]/gi, "").replace(/\s+/g, "-");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createCategory(token, {
        name: formData.name,
        slug: formData.slug || generateSlug(formData.name),
      });

      toast({
        title: "Success",
        description: "Category created successfully",
      });

      setFormData({
        name: "",
        slug: "",
        description: "",
        image_url: "",
      });

      onSuccess();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create category",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Modal
      isOpen={open}
      onClose={onClose}
      title="Create New Category"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Category Name *
          </label>
          <div className="relative">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="input-field pl-10"
            />
            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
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

        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            className="input-field"
          />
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
            disabled={loading || !formData.name}
          >
            {loading ? "Creating..." : "Create Category"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
