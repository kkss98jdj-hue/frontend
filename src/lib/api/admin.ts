const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL!;

// ======================= TYPES =======================
export interface Category {
  id: string;
  name: string;
  slug: string;
  product_count?: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category_id: string;
  is_featured: boolean;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  name: string;
  weight_grams: number;
  price: number;
  sku?: string;
  is_active: boolean;
  available_stock?: number;
}

export interface ProductDescription {
  id: string;
  product_id: string;
  description?: string;
  ingredients?: string;
  nutrition_facts?: Record<string, any>;
  benefits?: string;
  storage_instructions?: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  is_primary: boolean;
  created_at: string;
}

export interface InventoryBatch {
  id: string;
  product_id: string;
  variant_id?: string;
  batch_number?: string;
  quantity: number;
  price: number;
  discount_percent: number;
  production_date?: string;
  expiry_date: string;
  is_active: boolean;
  created_at: string;
}

export interface DashboardStats {
  total_products: number;
  active_products: number;
  total_categories: number;
  total_variants: number;
  total_inventory_value: number;
  low_stock_items: number;
  featured_products: number;
  expiring_soon: number;
}

// ======================= AUTH HEADERS =======================
const getHeaders = (token: string) => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`,
});

const handleResponse = async (res: Response) => {
  if (!res.ok) {
    const error = await res.text().catch(() => 'Request failed');
    throw new Error(error || 'Request failed');
  }
  return res.json();
};

// ======================= CATEGORY API =======================
export async function getAdminCategories(token: string): Promise<Category[]> {
  const res = await fetch(`${API_BASE}/admin/categories`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
}

// ======================= CATEGORY API =======================

export async function createCategory(
  token: string,
  data: FormData
): Promise<Category> {
  const res = await fetch(`${API_BASE}/admin/categories`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: data,
  });
  return handleResponse(res);
}

export async function updateCategory(
  token: string,
  categoryId: string,
  data: FormData
): Promise<Category> {
  const res = await fetch(`${API_BASE}/admin/categories/${categoryId}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: data,
  });
  return handleResponse(res);
}


export async function deleteCategory(
  token: string,
  categoryId: string
): Promise<void> {
  const res = await fetch(`${API_BASE}/admin/categories/${categoryId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  await handleResponse(res);
}

// ======================= PRODUCT API =======================
export async function getAdminProducts(token: string): Promise<Product[]> {
  const res = await fetch(`${API_BASE}/admin/products`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
}

export async function getProductById(
  token: string,
  productId: string
): Promise<Product> {
  const res = await fetch(`${API_BASE}/admin/products/${productId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
}

export async function createProduct(
  token: string,
  data: {
    name: string;
    slug: string;
    category_id: string;
    is_featured?: boolean;
  }
): Promise<Product> {
  const res = await fetch(`${API_BASE}/admin/products`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function updateProduct(
  token: string,
  productId: string,
  data: Partial<{
    name: string;
    slug: string;
    category_id: string;
    is_featured: boolean;
    is_active: boolean;
  }>
): Promise<Product> {
  const cleanData = Object.fromEntries(
    Object.entries(data).filter(([_, v]) => v !== undefined)
  );
  
  const res = await fetch(`${API_BASE}/admin/products/${productId}`, {
    method: 'PUT',
    headers: getHeaders(token),
    body: JSON.stringify(cleanData),
  });
  return handleResponse(res);
}

export async function deleteProduct(
  token: string,
  productId: string
): Promise<void> {
  const res = await fetch(`${API_BASE}/admin/products/${productId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  await handleResponse(res);
}

export async function restoreProduct(
  token: string,
  productId: string
): Promise<Product> {
  const res = await fetch(`${API_BASE}/admin/products/${productId}/restore`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
}

// ======================= PRODUCT VARIANT API =======================
export async function getProductVariants(
  token: string,
  productId: string
): Promise<ProductVariant[]> {
  const res = await fetch(`${API_BASE}/admin/products/${productId}/variants`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
}

// lib/api/admin.ts - UPDATED
export async function createProductVariant(
  token: string,
  productId: string,
  data: {
    name: string;
    weight_grams: number;
    sku?: string;
    // NO price field!
  }
): Promise<any> {
  const res = await fetch(`${API_BASE}/admin/products/${productId}/variants`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function updateProductVariant(
  token: string,
  variantId: string,
  data: Partial<{
    name: string;
    weight_grams: number;
    sku: string;
    is_active: boolean;
    // NO price field!
  }>
): Promise<any> {
  const cleanData = Object.fromEntries(
    Object.entries(data).filter(([_, v]) => v !== undefined)
  );
  
  const res = await fetch(`${API_BASE}/admin/products/variants/${variantId}`, {
    method: 'PUT',
    headers: getHeaders(token),
    body: JSON.stringify(cleanData),
  });
  return handleResponse(res);
}

export async function deleteProductVariant(
  token: string,
  variantId: string
): Promise<void> {
  const res = await fetch(`${API_BASE}/admin/products/variants/${variantId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  await handleResponse(res);
}

// ======================= PRODUCT DESCRIPTION API =======================
export async function getProductDescription(
  token: string,
  productId: string
): Promise<ProductDescription> {
  const res = await fetch(`${API_BASE}/admin/products/${productId}/description`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
}

export async function upsertProductDescription(
  token: string,
  productId: string,
  data: Partial<{
    description: string;
    ingredients: string;
    nutrition_facts: Record<string, any>;
    benefits: string;
    storage_instructions: string;
  }>
): Promise<ProductDescription> {
  const cleanData = Object.fromEntries(
    Object.entries(data).filter(([_, v]) => v !== undefined)
  );
  
  const res = await fetch(`${API_BASE}/admin/products/${productId}/description`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify(cleanData),
  });
  return handleResponse(res);
}

// ======================= PRODUCT IMAGES API =======================
export async function getProductImages(
  token: string,
  productId: string
): Promise<ProductImage[]> {
  const res = await fetch(`${API_BASE}/admin/products/${productId}/images`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
}

// Add to your existing API functions
export async function uploadProductImage(
  token: string,
  productId: string,
  formData: FormData
): Promise<any> {
  const res = await fetch(`${API_BASE}/admin/products/${productId}/images`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  return handleResponse(res);
}

// Get product stock summary
export async function getProductStockSummary(
  token: string,
  productId: string
): Promise<any> {
  const res = await fetch(`${API_BASE}/admin/products/${productId}/stock-summary`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
}

export async function deleteProductImage(
  token: string,
  imageId: string
): Promise<void> {
  const res = await fetch(`${API_BASE}/admin/products/images/${imageId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  await handleResponse(res);
}

export async function setPrimaryImage(
  token: string,
  imageId: string
): Promise<ProductImage> {
  const res = await fetch(`${API_BASE}/admin/products/images/${imageId}/set-primary`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
}

// ======================= INVENTORY API =======================
export async function getInventoryByProduct(
  token: string,
  productId: string
): Promise<InventoryBatch[]> {
  const res = await fetch(`${API_BASE}/admin/products/${productId}/inventory`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
}

export async function addInventory(
  token: string,
  productId: string,
  data: {
    variant_id?: string;
    quantity: number;
    price: number;
    discount_percent?: number;
    production_date?: string;
    expiry_date: string;
  }
): Promise<InventoryBatch> {
  const cleanData = Object.fromEntries(
    Object.entries(data).filter(([_, v]) => v !== undefined)
  );
  
  const res = await fetch(`${API_BASE}/admin/products/${productId}/inventory`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify(cleanData),
  });
  return handleResponse(res);
}

export async function updateInventory(
  token: string,
  batchId: string,
  data: Partial<{
    quantity: number;
    price: number;
    discount_percent: number;
    production_date: string;
    expiry_date: string;
  }>
): Promise<InventoryBatch> {
  const cleanData = Object.fromEntries(
    Object.entries(data).filter(([_, v]) => v !== undefined)
  );
  
  const res = await fetch(`${API_BASE}/admin/inventory/${batchId}`, {
    method: 'PUT',
    headers: getHeaders(token),
    body: JSON.stringify(cleanData),
  });
  return handleResponse(res);
}

export async function deleteInventory(
  token: string,
  batchId: string
): Promise<void> {
  const res = await fetch(`${API_BASE}/admin/inventory/${batchId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  await handleResponse(res);
}

// ======================= DASHBOARD API =======================
export async function getDashboardStats(
  token: string
): Promise<DashboardStats> {
  const res = await fetch(`${API_BASE}/admin/dashboard/stats`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
}

// ======================= CLOUDINARY UPLOAD =======================
export async function uploadToCloudinary(
  token: string,
  file: File,
  folder?: string
): Promise<{ secure_url: string }> {
  const formData = new FormData();
  formData.append('file', file);
  if (folder) formData.append('folder', folder);
  
  const res = await fetch(`${API_BASE}/admin/upload/image`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  return handleResponse(res);
}