// app/admin/categories/CategoriesClient.tsx
"use client";

import { useState } from "react";
import { Plus, RefreshCw } from "lucide-react";
import CategoriesTable from "@/app/admin/components/CategoriesTable";
import CategoryModal from "@/app/admin/components/CategoryModal";
import { deleteCategory } from "@/lib/api/admin";
import { toast } from "@/app/hooks/use-toast";

export default function CategoriesClient({ categories, token }: any) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = async () => {
    setIsRefreshing(true);
    window.location.reload();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category? This action cannot be undone.")) return;
    try {
      await deleteCategory(token, id);
      toast({ 
        title: "Category Deleted", 
        description: "The category has been successfully deleted.",
      });
      refresh();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete category. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Categories</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your product categories and organize your store
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={refresh}
            disabled={isRefreshing}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <Plus className="h-4 w-4" />
            Add Category
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
        <CategoriesTable
          categories={categories}
          onEdit={(c: any) => {
            setEditing(c);
            setOpen(true);
          }}
          onDelete={handleDelete}
        />
      </div>

      <CategoryModal
        open={open}
        token={token}
        category={editing}
        onClose={() => {
          setOpen(false);
          setTimeout(() => setEditing(null), 300);
        }}
        onSuccess={refresh}
      />
    </div>
  );
}