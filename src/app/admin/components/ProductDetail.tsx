"use client";

import { useState } from "react";
import { 
  Package, 
  Edit2, 
  Save, 
  X,
  Star,
  StarOff,
  CheckCircle,
  XCircle,
  Scale,
  DollarSign,
  Plus,
  Trash2,
  Image as ImageIcon,
  FileText,
  Calendar,
  AlertTriangle
} from "lucide-react";
import { toast } from "@/app/hooks/use-toast";
import { 
  updateProduct, 
  createProductVariant,
  updateProductVariant,
  deleteProductVariant,
  upsertProductDescription,
  uploadProductImage,
  deleteProductImage,
  setPrimaryImage,
  addInventory,
  updateInventory,
  deleteInventory
} from "@/lib/api/admin";

interface ProductDetailProps {
  product: any;
  description: any;
  images: any[];
  variants: any[];
  inventory: any[];
  token: string;
}

const tabs = [
  { id: 'info', label: 'Info', icon: Package },
  { id: 'variants', label: 'Variants', icon: Scale },
  { id: 'images', label: 'Images', icon: ImageIcon },
  { id: 'description', label: 'Description', icon: FileText },
  { id: 'inventory', label: 'Inventory', icon: Package },
];

export default function ProductDetail({
  product,
  description,
  images,
  variants,
  inventory,
  token,
}: ProductDetailProps) {
  const [activeTab, setActiveTab] = useState('info');
  const [loading, setLoading] = useState(false);

  // ======================= INFO TAB =======================
  const ProductInfoTab = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
      name: product.name,
      slug: product.slug,
      is_featured: product.is_featured,
      is_active: product.is_active,
    });

    const handleSave = async () => {
      setLoading(true);
      try {
        await updateProduct(token, product.id, {
          name: formData.name,
          slug: formData.slug,
          is_featured: formData.is_featured,
          is_active: formData.is_active,
        });

        toast({
          title: "Success",
          description: "Product updated successfully",
        });

        setIsEditing(false);
        window.location.reload();
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to update product",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900">Product Information</h3>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm"
            >
              <Edit2 className="h-4 w-4 mr-2" />
              Edit
            </button>
          ) : (
            <div className="flex space-x-2">
              <button
                onClick={() => setIsEditing(false)}
                className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={loading}
                className="inline-flex items-center px-3 py-2 bg-organic-600 text-white rounded-md text-sm"
              >
                <Save className="h-4 w-4 mr-2" />
                Save
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="border rounded-md px-3 py-2 w-full mt-1"
              />
            ) : (
              <p className="mt-1 text-gray-900">{product.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Slug</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                className="border rounded-md px-3 py-2 w-full mt-1"
              />
            ) : (
              <code className="mt-1 text-gray-600 bg-gray-100 px-2 py-1 rounded text-sm">{product.slug}</code>
            )}
          </div>
        </div>

        <div className="flex space-x-6">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="is_featured"
              checked={formData.is_featured}
              onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
              disabled={!isEditing}
              className="h-4 w-4 rounded border-gray-300"
            />
            <label htmlFor="is_featured" className="ml-2 flex items-center text-sm">
              {formData.is_featured ? (
                <>
                  <Star className="h-4 w-4 text-amber-500 mr-1" />
                  Featured
                </>
              ) : (
                <>
                  <StarOff className="h-4 w-4 text-gray-400 mr-1" />
                  Not Featured
                </>
              )}
            </label>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="is_active"
              checked={formData.is_active}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
              disabled={!isEditing}
              className="h-4 w-4 rounded border-gray-300"
            />
            <label htmlFor="is_active" className="ml-2 flex items-center text-sm">
              {formData.is_active ? (
                <>
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  Active
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-red-500 mr-1" />
                  Inactive
                </>
              )}
            </label>
          </div>
        </div>
      </div>
    );
  };

  // ======================= VARIANTS TAB =======================
  const ProductVariantsTab = () => {
    const [showAddModal, setShowAddModal] = useState(false);
    const [newVariant, setNewVariant] = useState({
      name: "",
      weight_grams: "",
      price: "",
      sku: "",
    });

    const handleAddVariant = async () => {
      if (!newVariant.name || !newVariant.weight_grams || !newVariant.price) {
        toast({
          title: "Error",
          description: "Please fill all required fields",
          variant: "destructive",
        });
        return;
      }

      setLoading(true);
      try {
        await createProductVariant(token, product.id, {
          name: newVariant.name,
          weight_grams: parseFloat(newVariant.weight_grams),
          price: parseFloat(newVariant.price),
          sku: newVariant.sku || undefined,
        });

        toast({
          title: "Success",
          description: "Variant added successfully",
        });

        setShowAddModal(false);
        setNewVariant({ name: "", weight_grams: "", price: "", sku: "" });
        window.location.reload();
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to add variant",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    const handleDeleteVariant = async (variantId: string) => {
      if (!confirm("Delete this variant?")) return;

      try {
        await deleteProductVariant(token, variantId);
        toast({
          title: "Success",
          description: "Variant deleted",
        });
        window.location.reload();
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to delete variant",
          variant: "destructive",
        });
      }
    };

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900">Product Variants</h3>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center px-3 py-2 bg-organic-600 text-white rounded-md text-sm"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Variant
          </button>
        </div>

        {variants.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
            <Scale className="h-12 w-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-500">No variants yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Weight</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">SKU</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {variants.map((variant) => (
                  <tr key={variant.id}>
                    <td className="px-6 py-4">{variant.name}</td>
                    <td className="px-6 py-4">{variant.weight_grams}g</td>
                    <td className="px-6 py-4">₹{variant.price}</td>
                    <td className="px-6 py-4">{variant.sku || "-"}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDeleteVariant(variant.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Add Variant Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-medium mb-4">Add New Variant</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Variant Name</label>
                  <input
                    type="text"
                    value={newVariant.name}
                    onChange={(e) => setNewVariant({ ...newVariant, name: e.target.value })}
                    placeholder="e.g., 250g, 500g"
                    className="border rounded-md px-3 py-2 w-full mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Weight (g)</label>
                    <input
                      type="number"
                      value={newVariant.weight_grams}
                      onChange={(e) => setNewVariant({ ...newVariant, weight_grams: e.target.value })}
                      placeholder="250"
                      className="border rounded-md px-3 py-2 w-full mt-1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Price (₹)</label>
                    <input
                      type="number"
                      value={newVariant.price}
                      onChange={(e) => setNewVariant({ ...newVariant, price: e.target.value })}
                      placeholder="299.99"
                      step="0.01"
                      className="border rounded-md px-3 py-2 w-full mt-1"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">SKU (Optional)</label>
                  <input
                    type="text"
                    value={newVariant.sku}
                    onChange={(e) => setNewVariant({ ...newVariant, sku: e.target.value })}
                    placeholder="PROD-250G-001"
                    className="border rounded-md px-3 py-2 w-full mt-1"
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 border rounded-md text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddVariant}
                    disabled={loading}
                    className="px-4 py-2 bg-organic-600 text-white rounded-md text-sm"
                  >
                    {loading ? "Adding..." : "Add Variant"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ======================= IMAGES TAB =======================
  const ProductImagesTab = () => {
    const [uploading, setUploading] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        setSelectedFile(e.target.files[0]);
      }
    };

    const handleUpload = async () => {
      if (!selectedFile) return;

      setUploading(true);
      try {
        const formData = new FormData();
        formData.append('file', selectedFile);
        
        await uploadProductImage(token, product.id, formData);
        
        toast({
          title: "Success",
          description: "Image uploaded successfully",
        });

        setSelectedFile(null);
        window.location.reload();
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to upload image",
          variant: "destructive",
        });
      } finally {
        setUploading(false);
      }
    };

    const handleDeleteImage = async (imageId: string) => {
      if (!confirm("Delete this image?")) return;

      try {
        await deleteProductImage(token, imageId);
        toast({
          title: "Success",
          description: "Image deleted",
        });
        window.location.reload();
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to delete image",
          variant: "destructive",
        });
      }
    };

    const handleSetPrimary = async (imageId: string) => {
      try {
        await setPrimaryImage(token, imageId);
        toast({
          title: "Success",
          description: "Set as primary image",
        });
        window.location.reload();
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to set primary image",
          variant: "destructive",
        });
      }
    };

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900">Product Images</h3>
        </div>

        {/* Upload Section */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <input
            type="file"
            id="image-upload"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <label htmlFor="image-upload" className="cursor-pointer">
            <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600">
              {selectedFile ? selectedFile.name : "Click to select an image"}
            </p>
          </label>
          {selectedFile && (
            <div className="mt-4">
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="px-4 py-2 bg-organic-600 text-white rounded-md text-sm"
              >
                {uploading ? "Uploading..." : "Upload Image"}
              </button>
            </div>
          )}
        </div>

        {/* Images Grid */}
        {images.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No images uploaded yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((image) => (
              <div key={image.id} className="relative group">
                <img
                  src={image.image_url}
                  alt="Product"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex space-x-2">
                    {!image.is_primary && (
                      <button
                        onClick={() => handleSetPrimary(image.id)}
                        className="bg-white p-2 rounded-full hover:bg-gray-100"
                        title="Set as primary"
                      >
                        <Star className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteImage(image.id)}
                      className="bg-white p-2 rounded-full hover:bg-gray-100"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                {image.is_primary && (
                  <div className="absolute top-2 left-2 bg-amber-500 text-white text-xs px-2 py-1 rounded">
                    Primary
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  // ======================= DESCRIPTION TAB =======================
  const ProductDescriptionTab = () => {
    const [formData, setFormData] = useState({
      description: description?.description || "",
      ingredients: description?.ingredients || "",
      benefits: description?.benefits || "",
      storage_instructions: description?.storage_instructions || "",
    });
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
      setSaving(true);
      try {
        await upsertProductDescription(token, product.id, {
          description: formData.description,
          ingredients: formData.ingredients,
          benefits: formData.benefits,
          storage_instructions: formData.storage_instructions,
        });

        toast({
          title: "Success",
          description: "Description saved successfully",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to save description",
          variant: "destructive",
        });
      } finally {
        setSaving(false);
      }
    };

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900">Product Description</h3>
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center px-3 py-2 bg-organic-600 text-white rounded-md text-sm"
          >
            <Save className="h-4 w-4 mr-2" />
            {saving ? "Saving..." : "Save"}
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="border rounded-md px-3 py-2 w-full"
              placeholder="Detailed product description..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ingredients</label>
            <textarea
              value={formData.ingredients}
              onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
              rows={3}
              className="border rounded-md px-3 py-2 w-full"
              placeholder="List of ingredients..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Benefits</label>
            <textarea
              value={formData.benefits}
              onChange={(e) => setFormData({ ...formData, benefits: e.target.value })}
              rows={3}
              className="border rounded-md px-3 py-2 w-full"
              placeholder="Health benefits..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Storage Instructions</label>
            <textarea
              value={formData.storage_instructions}
              onChange={(e) => setFormData({ ...formData, storage_instructions: e.target.value })}
              rows={2}
              className="border rounded-md px-3 py-2 w-full"
              placeholder="How to store the product..."
            />
          </div>
        </div>
      </div>
    );
  };

  // ======================= INVENTORY TAB =======================
  const ProductInventoryTab = () => {
    const [showAddModal, setShowAddModal] = useState(false);
    const [newInventory, setNewInventory] = useState({
      quantity: "",
      price: "",
      discount_percent: "0",
      expiry_date: "",
    });

    const handleAddInventory = async () => {
      if (!newInventory.quantity || !newInventory.price || !newInventory.expiry_date) {
        toast({
          title: "Error",
          description: "Please fill all required fields",
          variant: "destructive",
        });
        return;
      }

      setLoading(true);
      try {
        await addInventory(token, product.id, {
          quantity: parseInt(newInventory.quantity),
          price: parseFloat(newInventory.price),
          discount_percent: parseInt(newInventory.discount_percent) || 0,
          expiry_date: newInventory.expiry_date,
        });

        toast({
          title: "Success",
          description: "Inventory added successfully",
        });

        setShowAddModal(false);
        setNewInventory({ quantity: "", price: "", discount_percent: "0", expiry_date: "" });
        window.location.reload();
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

    const handleDeleteInventory = async (batchId: string) => {
      if (!confirm("Delete this inventory batch?")) return;

      try {
        await deleteInventory(token, batchId);
        toast({
          title: "Success",
          description: "Inventory deleted",
        });
        window.location.reload();
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to delete inventory",
          variant: "destructive",
        });
      }
    };

    // Calculate days until expiry
    const getDaysUntilExpiry = (expiryDate: string) => {
      const expiry = new Date(expiryDate);
      const today = new Date();
      const diffTime = expiry.getTime() - today.getTime();
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    };

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900">Inventory Management</h3>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center px-3 py-2 bg-organic-600 text-white rounded-md text-sm"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Inventory
          </button>
        </div>

        {inventory.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-500">No inventory records</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Discount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Expiry</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Days Left</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {inventory.map((batch) => {
                  const daysLeft = getDaysUntilExpiry(batch.expiry_date);
                  const isExpiringSoon = daysLeft <= 7;
                  const isExpired = daysLeft < 0;

                  return (
                    <tr key={batch.id}>
                      <td className="px-6 py-4">{batch.quantity} units</td>
                      <td className="px-6 py-4">₹{batch.price}</td>
                      <td className="px-6 py-4">{batch.discount_percent}%</td>
                      <td className="px-6 py-4">
                        {new Date(batch.expiry_date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          isExpired
                            ? 'bg-red-100 text-red-800'
                            : isExpiringSoon
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {isExpired ? 'Expired' : `${daysLeft} days`}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleDeleteInventory(batch.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Add Inventory Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-medium mb-4">Add Inventory Batch</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Quantity</label>
                    <input
                      type="number"
                      value={newInventory.quantity}
                      onChange={(e) => setNewInventory({ ...newInventory, quantity: e.target.value })}
                      placeholder="100"
                      min="1"
                      className="border rounded-md px-3 py-2 w-full mt-1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Price (₹)</label>
                    <input
                      type="number"
                      value={newInventory.price}
                      onChange={(e) => setNewInventory({ ...newInventory, price: e.target.value })}
                      placeholder="299.99"
                      step="0.01"
                      min="0"
                      className="border rounded-md px-3 py-2 w-full mt-1"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Discount %</label>
                  <input
                    type="number"
                    value={newInventory.discount_percent}
                    onChange={(e) => setNewInventory({ ...newInventory, discount_percent: e.target.value })}
                    placeholder="0"
                    min="0"
                    max="100"
                    className="border rounded-md px-3 py-2 w-full mt-1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
                  <input
                    type="date"
                    value={newInventory.expiry_date}
                    onChange={(e) => setNewInventory({ ...newInventory, expiry_date: e.target.value })}
                    className="border rounded-md px-3 py-2 w-full mt-1"
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 border rounded-md text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddInventory}
                    disabled={loading}
                    className="px-4 py-2 bg-organic-600 text-white rounded-md text-sm"
                  >
                    {loading ? "Adding..." : "Add Inventory"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ======================= RENDER ACTIVE TAB =======================
  const renderTabContent = () => {
    switch (activeTab) {
      case 'info':
        return <ProductInfoTab />;
      case 'variants':
        return <ProductVariantsTab />;
      case 'images':
        return <ProductImagesTab />;
      case 'description':
        return <ProductDescriptionTab />;
      case 'inventory':
        return <ProductInventoryTab />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white shadow rounded-lg">
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex -mb-px">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-6 text-sm font-medium border-b-2 flex items-center ${
                  activeTab === tab.id
                    ? 'border-organic-500 text-organic-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4 mr-2" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {renderTabContent()}
      </div>
    </div>
  );
}