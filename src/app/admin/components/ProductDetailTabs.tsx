"use client";

import { useState } from "react";
import { 
  Package, 
  Layers, 
  Image as ImageIcon, 
  FileText,
  PackageOpen 
} from "lucide-react";
import { Product, ProductDescription, ProductImage, ProductVariant, InventoryBatch } from "@/lib/api/admin";
import OverviewTab from "./product-tabs/OverviewTab";
import VariantsTab from "./product-tabs/VariantsTab";
import ImagesTab from "./product-tabs/ImagesTab";
import DescriptionTab from "./product-tabs/DescriptionTab";
import InventoryTab from "./product-tabs/InventoryTab";

interface ProductDetailTabsProps {
  product: Product;
  description: ProductDescription;
  images: ProductImage[];
  variants: ProductVariant[];
  inventory: InventoryBatch[];
  token: string;
}

const tabs = [
  { id: 'overview', name: 'Overview', icon: Package },
  { id: 'variants', name: 'Variants', icon: Layers },
  { id: 'images', name: 'Images', icon: ImageIcon },
  { id: 'description', name: 'Description', icon: FileText },
  { id: 'inventory', name: 'Inventory', icon: PackageOpen },
];

export default function ProductDetailTabs({
  product,
  description,
  images,
  variants,
  inventory,
  token,
}: ProductDetailTabsProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab product={product} token={token} />;
      case 'variants':
        return <VariantsTab 
          productId={product.id} 
          variants={variants} 
          token={token} 
        />;
      case 'images':
        return <ImagesTab 
          productId={product.id} 
          images={images} 
          token={token} 
        />;
      case 'description':
        return <DescriptionTab 
          productId={product.id} 
          description={description} 
          token={token} 
        />;
      case 'inventory':
        return <InventoryTab 
          productId={product.id} 
          inventory={inventory} 
          token={token} 
        />;
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm
                  ${isActive
                    ? 'border-organic-500 text-organic-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                <Icon className={`
                  -ml-0.5 mr-2 h-5 w-5
                  ${isActive ? 'text-organic-500' : 'text-gray-400 group-hover:text-gray-500'}
                `} />
                {tab.name}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="py-6">
        {renderTabContent()}
      </div>
    </div>
  );
}