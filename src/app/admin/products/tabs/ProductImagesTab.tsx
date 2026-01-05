// app/admin/products/tabs/ProductImagesTab.tsx
"use client";

import { useEffect, useState } from "react";
import { Star, Trash2, Upload, Image as ImageIcon, X } from "lucide-react";
import { getProductImages, uploadProductImage, deleteProductImage, setPrimaryImage } from "@/lib/api/admin";
import { toast } from "@/app/hooks/use-toast";

export default function ProductImagesTab({ token, productId }: { token: string; productId: string }) {
  const [images, setImages] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);
  const [primaryIndex, setPrimaryIndex] = useState<number | null>(null);

  const loadImages = async () => {
    try {
      const data = await getProductImages(token, productId);
      setImages(data);
      const primaryIdx = data.findIndex((img: any) => img.is_primary);
      setPrimaryIndex(primaryIdx !== -1 ? primaryIdx : null);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load images",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    loadImages();
  }, [productId]);

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const formData = new FormData();
      Array.from(files).forEach(file => {
        formData.append('files', file);
      });
      if (primaryIndex !== null) {
        formData.append('primary_index', primaryIndex.toString());
      }

      await uploadProductImage(token, productId, formData);
      await loadImages();
      toast({
        title: "Success",
        description: `Uploaded ${files.length} image(s)`,
      });
    } catch (error: any) {
      toast({
        title: "Upload Failed",
        description: error.message || "Failed to upload images",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSetPrimary = async (imageId: string) => {
    try {
      await setPrimaryImage(token, imageId);
      await loadImages();
      toast({
        title: "Success",
        description: "Primary image updated",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to set primary image",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (imageId: string) => {
    if (!confirm("Are you sure you want to delete this image?")) return;
    
    try {
      await deleteProductImage(token, imageId);
      await loadImages();
      toast({
        title: "Success",
        description: "Image deleted",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete image",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <div className="rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-6">
        <div className="text-center">
          <Upload className="mx-auto h-12 w-12 text-gray-400" />
          <div className="mt-4">
            <label className="cursor-pointer">
              <span className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                <Upload className="h-4 w-4" />
                Select Images
              </span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => handleUpload(e.target.files)}
                className="hidden"
                disabled={uploading}
              />
            </label>
            <p className="mt-2 text-sm text-gray-500">
              PNG, JPG, GIF up to 10MB each
            </p>
          </div>
          {uploading && (
            <div className="mt-4">
              <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                <div className="h-full animate-pulse bg-blue-600"></div>
              </div>
              <p className="mt-2 text-sm text-gray-600">Uploading images...</p>
            </div>
          )}
        </div>
      </div>

      {/* Images Grid */}
      {images.length > 0 ? (
        <div>
          <h3 className="mb-4 text-lg font-medium text-gray-900">Product Images</h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {images.map((img, index) => (
              <div key={img.id} className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={img.image_url}
                    alt={`Product image ${index + 1}`}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="absolute bottom-2 left-2 right-2 flex justify-between">
                    <button
                      onClick={() => handleSetPrimary(img.id)}
                      className={`rounded-full p-1.5 ${img.is_primary ? 'bg-yellow-500 text-white' : 'bg-white/80 text-gray-700 hover:bg-white'}`}
                      title={img.is_primary ? "Primary Image" : "Set as Primary"}
                    >
                      <Star className={`h-4 w-4 ${img.is_primary ? 'fill-yellow-500' : ''}`} />
                    </button>
                    <button
                      onClick={() => handleDelete(img.id)}
                      className="rounded-full bg-white/80 p-1.5 text-red-600 hover:bg-white"
                      title="Delete Image"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                {img.is_primary && (
                  <div className="absolute top-2 left-2 rounded-full bg-yellow-500 px-2 py-0.5 text-xs font-medium text-white">
                    Primary
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No images</h3>
          <p className="mt-1 text-sm text-gray-500">Upload some images to get started</p>
        </div>
      )}
    </div>
  );
}