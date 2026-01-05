const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL!;


console.log("API BASE =", process.env.NEXT_PUBLIC_API_BASE_URL);


// ========================
// TYPES (match backend)
// ========================
export interface ProductListItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  image: string | null;
  discount_percent: number;
  in_stock: boolean;
}

export interface ProductDetail {
  id: string;
  name: string;
  description?: string;
  ingredients?: string;
  nutrition_facts?: Record<string, any>;
  benefits?: string;
  storage_instructions?: string;
  images: string[];
  in_stock: boolean;
}

// ========================
// API CALLS
// ========================
export async function getProducts(params: {
  page?: number;
  limit?: number;
  category?: string;
  q?: string;
  min_price?: number;
  max_price?: number;
  in_stock?: boolean;
}): Promise<ProductListItem[]> {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.set(key, String(value));
    }
  });

  const res = await fetch(
    `${API_BASE}/products?${searchParams.toString()}`,
    {
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return res.json();
}

export async function getProductDetail(
  slug: string
): Promise<ProductDetail> {
  const res = await fetch(`${API_BASE}/products/${slug}`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error("Product not found");
  }

  return res.json();
}
