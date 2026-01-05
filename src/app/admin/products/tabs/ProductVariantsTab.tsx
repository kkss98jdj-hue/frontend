// app/admin/products/tabs/ProductVariantsTab.tsx - UPDATED
"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Edit, Save, X, Package, Scale, Info } from "lucide-react";
import { 
  getProductVariants, 
  createProductVariant, 
  deleteProductVariant,
  updateProductVariant,
  getInventoryByProduct
} from "@/lib/api/admin";
import { toast } from "@/app/hooks/use-toast";

export default function ProductVariantsTab({ token, productId }: { token: string; productId: string }) {
  const [variants, setVariants] = useState<any[]>([]);
  const [inventory, setInventory] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    name: "",
    weight_grams: "",
    sku: "",
  });
  const [addForm, setAddForm] = useState({
    name: "",
    weight_grams: "",
    sku: "",
  });

  useEffect(() => {
    loadData();
  }, [productId]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [v, i] = await Promise.all([
        getProductVariants(token, productId),
        getInventoryByProduct(token, productId, true)
      ]);
      setVariants(v);
      setInventory(i);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load variants",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Get price info from inventory
  const getVariantPriceInfo = (variantId: string) => {
    const variantInventory = inventory
      .filter(item => item.variant_id === variantId && item.is_active)
      .filter(item => {
        const daysUntilExpiry = item.days_until_expiry || 999;
        return daysUntilExpiry >= 0;
      });

    if (variantInventory.length === 0) {
      return {
        currentPrice: null,
        priceRange: null,
        inventoryCount: 0,
        totalStock: 0,
        hasActiveInventory: false,
      };
    }

    const prices = variantInventory.map(item => item.price);
    const totalStock = variantInventory.reduce((sum, item) => sum + (item.remaining_quantity || 0), 0);
    
    return {
      currentPrice: Math.min(...prices), // Show lowest price
      priceRange: {
        min: Math.min(...prices),
        max: Math.max(...prices),
        avg: prices.reduce((a, b) => a + b, 0) / prices.length,
      },
      inventoryCount: variantInventory.length,
      totalStock,
      hasActiveInventory: true,
    };
  };

  const handleAdd = async () => {
    if (!addForm.name || !addForm.weight_grams) {
      toast({
        title: "Error",
        description: "Name and weight are required",
        variant: "destructive",
      });
      return;
    }

    try {
      await createProductVariant(token, productId, {
        name: addForm.name,
        weight_grams: Number(addForm.weight_grams),
        sku: addForm.sku || undefined,
        // NO price field!
      });
      
      toast({
        title: "Success",
        description: "Variant added successfully",
      });
      
      setAddForm({ name: "", weight_grams: "", sku: "" });
      await loadData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to add variant",
        variant: "destructive",
      });
    }
  };

  const handleEdit = async (variantId: string) => {
    try {
      await updateProductVariant(token, variantId, {
        name: editForm.name,
        weight_grams: Number(editForm.weight_grams),
        sku: editForm.sku || undefined,
        // NO price field!
      });
      
      toast({
        title: "Success",
        description: "Variant updated",
      });
      
      setEditingId(null);
      await loadData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update variant",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (variantId: string) => {
    const variant = variants.find(v => v.id === variantId);
    const priceInfo = getVariantPriceInfo(variantId);
    
    if (priceInfo.hasActiveInventory) {
      toast({
        title: "Cannot Delete",
        description: "Remove all inventory for this variant first",
        variant: "destructive",
      });
      return;
    }

    if (!confirm(`Delete variant "${variant?.name}"? This cannot be undone.`)) return;
    
    try {
      await deleteProductVariant(token, variantId);
      await loadData();
      toast({
        title: "Success",
        description: "Variant deleted",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete variant",
        variant: "destructive",
      });
    }
  };

  const startEdit = (variant: any) => {
    setEditingId(variant.id);
    setEditForm({
      name: variant.name,
      weight_grams: variant.weight_grams.toString(),
      sku: variant.sku || "",
    });
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Add Variant Form */}
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-medium text-gray-900">
          <Plus className="h-5 w-5" />
          Add New Variant
        </h3>
        
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Variant Name *
            </label>
            <input
              type="text"
              value={addForm.name}
              onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
              placeholder="e.g., 100g, 250g, 500g"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Weight (grams) *
            </label>
            <div className="relative">
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={addForm.weight_grams}
                onChange={(e) => setAddForm({ ...addForm, weight_grams: e.target.value })}
                placeholder="0.00"
                className="input-field pr-10"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">g</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              SKU (Optional)
            </label>
            <input
              type="text"
              value={addForm.sku}
              onChange={(e) => setAddForm({ ...addForm, sku: e.target.value })}
              placeholder="Stock Keeping Unit"
              className="input-field"
            />
          </div>
        </div>
        
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={handleAdd}
            disabled={!addForm.name || !addForm.weight_grams}
            className="btn-primary"
          >
            <Plus className="h-4 w-4" />
            Add Variant
          </button>
          
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Info className="h-4 w-4" />
            <span>Price will be set in Inventory tab</span>
          </div>
        </div>
      </div>

      {/* Variants List */}
      <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Product Variants</h3>
              <p className="mt-1 text-sm text-gray-500">
                Manage different sizes/weights of this product
              </p>
            </div>
            <div className="text-sm text-gray-600">
              {variants.length} variant{variants.length !== 1 ? 's' : ''}
            </div>
          </div>
        </div>
        
        {variants.length === 0 ? (
          <div className="text-center py-12">
            <Package className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No variants</h3>
            <p className="mt-1 text-sm text-gray-500">Add your first variant above</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {variants.map((variant) => {
              const priceInfo = getVariantPriceInfo(variant.id);
              
              return (
                <div key={variant.id} className="hover:bg-gray-50">
                  <div className="px-6 py-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-blue-100 p-2">
                            <Package className="h-5 w-5 text-blue-600" />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-3">
                              {editingId === variant.id ? (
                                <input
                                  type="text"
                                  value={editForm.name}
                                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                  className="input-field"
                                  autoFocus
                                />
                              ) : (
                                <h4 className="font-medium text-gray-900">{variant.name}</h4>
                              )}
                              
                              {variant.sku && (
                                <code className="rounded bg-gray-100 px-2 py-1 text-xs font-mono text-gray-700">
                                  {variant.sku}
                                </code>
                              )}
                            </div>
                            
                            <div className="mt-2 flex items-center gap-4">
                              <div className="flex items-center gap-2">
                                <Scale className="h-4 w-4 text-gray-400" />
                                <span className="text-sm text-gray-600">
                                  {editingId === variant.id ? (
                                    <input
                                      type="number"
                                      value={editForm.weight_grams}
                                      onChange={(e) => setEditForm({ ...editForm, weight_grams: e.target.value })}
                                      className="input-field w-32"
                                    />
                                  ) : (
                                    `${variant.weight_grams}g`
                                  )}
                                </span>
                              </div>
                              
                              {/* Price from Inventory */}
                              <div className="flex items-center gap-2">
                                <div className="h-1.5 w-1.5 rounded-full bg-gray-300"></div>
                                <span className="text-sm text-gray-600">
                                  {priceInfo.hasActiveInventory ? (
                                    <span className="font-medium text-green-700">
                                      ₹{priceInfo.currentPrice?.toFixed(2)}
                                      <span className="ml-1 text-xs font-normal text-gray-500">
                                        ({priceInfo.inventoryCount} batch{priceInfo.inventoryCount !== 1 ? 'es' : ''})
                                      </span>
                                    </span>
                                  ) : (
                                    <span className="text-amber-600">No inventory</span>
                                  )}
                                </span>
                              </div>
                              
                              {/* Stock */}
                              {priceInfo.totalStock > 0 && (
                                <div className="flex items-center gap-2">
                                  <div className="h-1.5 w-1.5 rounded-full bg-gray-300"></div>
                                  <span className="text-sm text-gray-600">
                                    {priceInfo.totalStock} units in stock
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Actions */}
                      <div className="ml-4 flex items-center gap-2">
                        {editingId === variant.id ? (
                          <>
                            <button
                              onClick={() => handleEdit(variant.id)}
                              className="inline-flex items-center gap-1 rounded-lg bg-green-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-green-700"
                            >
                              <Save className="h-4 w-4" />
                              Save
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                            >
                              <X className="h-4 w-4" />
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => startEdit(variant)}
                              className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                            >
                              <Edit className="h-4 w-4" />
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(variant.id)}
                              disabled={priceInfo.hasActiveInventory}
                              className="inline-flex items-center gap-1 rounded-lg border border-red-300 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed"
                              title={priceInfo.hasActiveInventory ? "Remove inventory first" : "Delete variant"}
                            >
                              <Trash2 className="h-4 w-4" />
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                    
                    {/* Price Range Info */}
                    {priceInfo.priceRange && (
                      <div className="mt-3 ml-14 rounded-lg bg-gray-50 p-3">
                        <div className="text-xs font-medium text-gray-700">Inventory Price Range:</div>
                        <div className="mt-1 grid grid-cols-3 gap-3">
                          <div className="text-center">
                            <div className="text-xs text-gray-500">Lowest</div>
                            <div className="font-medium text-green-700">₹{priceInfo.priceRange.min.toFixed(2)}</div>
                          </div>
                          <div className="text-center">
                            <div className="text-xs text-gray-500">Average</div>
                            <div className="font-medium text-gray-700">₹{priceInfo.priceRange.avg.toFixed(2)}</div>
                          </div>
                          <div className="text-center">
                            <div className="text-xs text-gray-500">Highest</div>
                            <div className="font-medium text-gray-700">₹{priceInfo.priceRange.max.toFixed(2)}</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Information Card */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-6">
        <h4 className="flex items-center gap-2 text-sm font-medium text-blue-900">
          <Info className="h-4 w-4" />
          How Variants Work
        </h4>
        <ul className="mt-3 space-y-2 text-sm text-blue-800">
          <li className="flex items-start gap-2">
            <div className="mt-0.5 h-1.5 w-1.5 rounded-full bg-blue-400"></div>
            <span><strong>Variants define product options</strong> (sizes, weights, colors)</span>
          </li>
          <li className="flex items-start gap-2">
            <div className="mt-0.5 h-1.5 w-1.5 rounded-full bg-blue-400"></div>
            <span><strong>Prices are set in Inventory tab</strong> for each variant</span>
          </li>
          <li className="flex items-start gap-2">
            <div className="mt-0.5 h-1.5 w-1.5 rounded-full bg-blue-400"></div>
            <span><strong>Same variant can have multiple prices</strong> from different inventory batches</span>
          </li>
          <li className="flex items-start gap-2">
            <div className="mt-0.5 h-1.5 w-1.5 rounded-full bg-blue-400"></div>
            <span><strong>Lowest active inventory price</strong> is shown to customers</span>
          </li>
        </ul>
        
        <div className="mt-4 rounded-lg bg-white p-4">
          <div className="text-sm text-gray-700">
            <strong>Example:</strong> "250g" variant could have:
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded border border-gray-200 p-2">
                <div className="font-medium">Batch A</div>
                <div className="text-green-700">₹299.00 (10 units)</div>
              </div>
              <div className="rounded border border-gray-200 p-2">
                <div className="font-medium">Batch B</div>
                <div className="text-green-700">₹279.00 (5 units)</div>
              </div>
            </div>
            <p className="mt-2 text-xs">Customers see: <strong>₹279.00</strong> (lowest price)</p>
          </div>
        </div>
      </div>
    </div>
  );
}