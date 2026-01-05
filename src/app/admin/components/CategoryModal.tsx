// app/admin/components/CategoryModal.tsx
"use client";

import { useEffect, useState } from "react";
import { Upload, X, Check, Eye, EyeOff, Image as ImageIcon } from "lucide-react";
import { toast } from "@/app/hooks/use-toast";
import { createCategory, updateCategory } from "@/lib/api/admin";

interface CategoryModalProps {
  open: boolean;
  token: string;
  category?: any;
  onClose: () => void;
  onSuccess: () => void;
}

export default function CategoryModal({
  open,
  token,
  category,
  onClose,
  onSuccess,
}: CategoryModalProps) {
  const isEdit = Boolean(category);

  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [showDescription, setShowDescription] = useState(false);

  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    is_active: true,
  });

  useEffect(() => {
    if (category && open) {
      setForm({
        name: category.name,
        slug: category.slug,
        description: category.description || "",
        is_active: category.is_active,
      });
      setPreview(category.image_url || null);
      setShowDescription(!!category.description);
    } else {
      reset();
    }
  }, [category, open]);

  const reset = () => {
    setForm({ name: "", slug: "", description: "", is_active: true });
    setPreview(null);
    setFile(null);
    setShowDescription(false);
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("slug", form.slug || generateSlug(form.name));
      fd.append("description", form.description);
      fd.append("is_active", String(form.is_active));
      if (file) fd.append("image", file);

      if (isEdit) {
        await updateCategory(token, category.id, fd);
      } else {
        await createCategory(token, fd);
      }

      toast({
        title: "Success",
        description: `Category ${isEdit ? "updated" : "created"} successfully`,
      });

      onSuccess();
      onClose();
      reset();
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message || "Operation failed",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-end justify-center px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        />

        {/* Modal Position */}
        <span className="hidden sm:inline-block sm:h-screen sm:align-middle" aria-hidden="true">
          &#8203;
        </span>

        {/* Modal Container */}
        <div className="relative inline-block transform overflow-hidden rounded-lg bg-white text-left align-bottom shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:align-middle">
          {/* Header */}
          <div className="bg-white px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold leading-6 text-gray-900">
                  {isEdit ? "Edit Category" : "Create New Category"}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {isEdit ? "Update category details" : "Add a new product category to your store"}
                </p>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white px-6 py-4">
            <div className="space-y-4">
              {/* Name Field - ALWAYS VISIBLE */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Electronics, Clothing"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (!isEdit && !form.slug) {
                      setForm(f => ({ ...f, slug: generateSlug(e.target.value) }));
                    }
                  }}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Slug Field - ALWAYS VISIBLE */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL Slug
                </label>
                <div className="flex">
                  <span className="inline-flex items-center rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 px-3 text-sm text-gray-500">
                    /categories/
                  </span>
                  <input
                    type="text"
                    placeholder="auto-generated-slug"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: generateSlug(e.target.value) })}
                    className="flex-1 rounded-none rounded-r-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Description Toggle and Field */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowDescription(!showDescription)}
                    className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"
                  >
                    {showDescription ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    {showDescription ? "Hide" : "Add Description"}
                  </button>
                </div>
                {showDescription && (
                  <textarea
                    placeholder="Describe this category (optional)"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    rows={3}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                )}
              </div>

              {/* Image Upload Section - ALWAYS VISIBLE */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category Image
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">
                    {preview ? (
                      <div className="relative">
                        <img
                          src={preview}
                          alt="Preview"
                          className="h-20 w-20 rounded-lg object-cover border border-gray-200"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setPreview(null);
                            setFile(null);
                          }}
                          className="absolute -right-2 -top-2 rounded-full bg-white p-1 shadow border hover:bg-gray-50"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="h-20 w-20 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center">
                        <ImageIcon className="h-6 w-6 text-gray-400" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <label className="cursor-pointer">
                      <div className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
                        <Upload className="h-4 w-4" />
                        {preview ? "Change Image" : "Upload Image"}
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            setFile(f);
                            setPreview(URL.createObjectURL(f));
                          }
                        }}
                      />
                    </label>
                    <p className="mt-1 text-xs text-gray-500">
                      JPG, PNG or GIF. Recommended: 400×400px
                    </p>
                  </div>
                </div>
              </div>

              {/* Active Status - ALWAYS VISIBLE */}
              <div className="flex items-center justify-between py-4 border-t border-gray-200">
                <div>
                  <p className="text-sm font-medium text-gray-900">Active Status</p>
                  <p className="text-sm text-gray-500">
                    {form.is_active 
                      ? "Category is visible to customers" 
                      : "Category is hidden from customers"}
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 flex items-center justify-end gap-3 border-t border-gray-200 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !form.name.trim()}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Saving...
                  </>
                ) : (
                  <>
                    <Check className="h-4 w-4" />
                    {isEdit ? "Update" : "Create"}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}