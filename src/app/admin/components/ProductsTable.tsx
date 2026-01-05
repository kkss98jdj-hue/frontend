"use client";

import Link from "next/link";
import { 
  Package, 
  Eye, 
  Edit, 
  Trash2,
  Star,
  CheckCircle,
  XCircle
} from "lucide-react";
import { updateProduct, deleteProduct } from "@/lib/api/admin";
import { toast } from "@/app/hooks/use-toast";

interface Product {
  id: string;
  name: string;
  slug: string;
  category_id: string;
  is_featured: boolean;
  is_active: boolean;
}

interface Category {
  id: string;
  name: string;
}

interface ProductsTableProps {
  products: Product[];
  categories: Category[];
  token: string;
  onEdit: (product: Product) => void;
}

export default function ProductsTable({ products, categories, token, onEdit }: ProductsTableProps) {
  const getCategoryName = (categoryId: string) => {
    return categories.find(c => c.id === categoryId)?.name || "Unknown";
  };

  const handleToggleFeatured = async (product: Product) => {
    try {
      await updateProduct(token, product.id, {
        is_featured: !product.is_featured,
      });
      toast({
        title: "Success",
        description: `Product ${!product.is_featured ? 'featured' : 'unfeatured'}`,
      });
      window.location.reload();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update",
        variant: "destructive",
      });
    }
  };

  const handleToggleStatus = async (product: Product) => {
    try {
      if (product.is_active) {
        await deleteProduct(token, product.id);
        toast({
          title: "Success",
          description: "Product deactivated",
        });
      } else {
        // For restore, you might need to call restore endpoint
        toast({
          title: "Info",
          description: "Product is inactive. Need to implement restore.",
        });
      }
      window.location.reload();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update status",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (productId: string, productName: string) => {
    if (!confirm(`Delete product "${productName}"?`)) return;
    
    try {
      await deleteProduct(token, productId);
      toast({
        title: "Success",
        description: "Product deleted",
      });
      window.location.reload();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Featured</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-50">
              <td className="px-6 py-4">
                <div className="flex items-center">
                  <div className="bg-organic-50 p-2 rounded-lg">
                    <Package className="h-4 w-4 text-organic-600" />
                  </div>
                  <div className="ml-3">
                    <div className="font-medium text-gray-900">{product.name}</div>
                    <div className="text-sm text-gray-500">{product.slug}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="px-2 py-1 text-xs rounded-full bg-organic-100 text-organic-800">
                  {getCategoryName(product.category_id)}
                </span>
              </td>
              <td className="px-6 py-4">
                <button
                  onClick={() => handleToggleStatus(product)}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs ${
                    product.is_active
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {product.is_active ? (
                    <>
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Active
                    </>
                  ) : (
                    <>
                      <XCircle className="h-3 w-3 mr-1" />
                      Inactive
                    </>
                  )}
                </button>
              </td>
              <td className="px-6 py-4">
                <button
                  onClick={() => handleToggleFeatured(product)}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs ${
                    product.is_featured
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {product.is_featured ? (
                    <>
                      <Star className="h-3 w-3 mr-1" />
                      Featured
                    </>
                  ) : (
                    'Standard'
                  )}
                </button>
              </td>
              <td className="px-6 py-4">
                <div className="flex space-x-2">
                  <button
                    onClick={() => onEdit(product)}
                    className="text-organic-600 hover:text-organic-900"
                    title="Edit"
                    >
                    <Edit className="h-4 w-4" />
                    </button>

                  <button
                    onClick={() => handleDelete(product.id, product.name)}
                    className="text-red-600 hover:text-red-900"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {products.length === 0 && (
        <div className="text-center py-12">
          <Package className="h-12 w-12 text-gray-400 mx-auto" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No products</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by creating a product</p>
        </div>
      )}
    </div>
  );
}