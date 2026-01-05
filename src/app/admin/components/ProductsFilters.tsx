"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { 
  Search, 
  Filter, 
  X,
  Tag,
  Star,
  CheckCircle,
  XCircle
} from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface ProductsFiltersProps {
  categories: Category[];
  initialFilters: {
    category?: string;
    status?: string;
    featured?: string;
    search?: string;
  };
}

export default function ProductsFilters({ 
  categories, 
  initialFilters 
}: ProductsFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  
  const [filters, setFilters] = useState({
    search: initialFilters.search || "",
    category: initialFilters.category || "",
    status: initialFilters.status || "",
    featured: initialFilters.featured || "",
  });
  
  const [isExpanded, setIsExpanded] = useState(false);

  const applyFilters = () => {
    const params = new URLSearchParams();
    
    if (filters.search) params.set("search", filters.search);
    if (filters.category) params.set("category", filters.category);
    if (filters.status) params.set("status", filters.status);
    if (filters.featured) params.set("featured", filters.featured);
    
    const queryString = params.toString();
    router.push(`${pathname}${queryString ? `?${queryString}` : ""}`);
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      category: "",
      status: "",
      featured: "",
    });
    router.push(pathname);
  };

  const hasActiveFilters = 
    filters.search || 
    filters.category || 
    filters.status || 
    filters.featured;

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900">Filters</h3>
          </div>
          
          <div className="flex space-x-2">
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
              >
                <X className="h-4 w-4 mr-2" />
                Clear All
              </button>
            )}
            
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
            >
              {isExpanded ? "Show Less" : "More Filters"}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              onKeyPress={(e) => e.key === "Enter" && applyFilters()}
              placeholder="Search products by name..."
              className="input-field pl-10"
            />
            {filters.search && (
              <button
                onClick={() => setFilters({ ...filters, search: "" })}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Filter Chips */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 mb-4">
            {filters.category && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-organic-100 text-organic-800">
                Category: {categories.find(c => c.id === filters.category)?.name}
                <button
                  onClick={() => setFilters({ ...filters, category: "" })}
                  className="ml-2 text-organic-600 hover:text-organic-800"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            
            {filters.status && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                Status: {filters.status === "active" ? "Active" : "Inactive"}
                <button
                  onClick={() => setFilters({ ...filters, status: "" })}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            
            {filters.featured && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-amber-100 text-amber-800">
                {filters.featured === "featured" ? "Featured" : "Not Featured"}
                <button
                  onClick={() => setFilters({ ...filters, featured: "" })}
                  className="ml-2 text-amber-600 hover:text-amber-800"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
          </div>
        )}

        {/* Expanded Filters */}
        {isExpanded && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <div className="flex items-center">
                  <Tag className="h-4 w-4 mr-2 text-gray-400" />
                  Category
                </div>
              </label>
              <select
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="input-field"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <div className="flex items-center">
                  {filters.status === "active" ? (
                    <CheckCircle className="h-4 w-4 mr-2 text-green-400" />
                  ) : filters.status === "inactive" ? (
                    <XCircle className="h-4 w-4 mr-2 text-red-400" />
                  ) : (
                    <div className="h-4 w-4 mr-2 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-gray-400" />
                    </div>
                  )}
                  Status
                </div>
              </label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="input-field"
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            {/* Featured Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <div className="flex items-center">
                  <Star className="h-4 w-4 mr-2 text-amber-400" />
                  Featured
                </div>
              </label>
              <select
                value={filters.featured}
                onChange={(e) => setFilters({ ...filters, featured: e.target.value })}
                className="input-field"
              >
                <option value="">All Products</option>
                <option value="featured">Featured Only</option>
                <option value="not-featured">Not Featured</option>
              </select>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <div className="text-sm text-gray-500">
            {hasActiveFilters ? "Filters applied" : "No filters applied"}
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={clearFilters}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
            >
              Reset
            </button>
            <button
              onClick={applyFilters}
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-organic-600 hover:bg-organic-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-organic-500"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}