// app/admin/products/tabs/ProductDescriptionTab.tsx
"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { getProductDescription, upsertProductDescription } from "@/lib/api/admin";
import { toast } from "@/app/hooks/use-toast";

export default function ProductDescriptionTab({ token, productId }: { token: string; productId: string }) {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    description: "",
    ingredients: "",
    nutrition_facts: "",
    benefits: "",
    storage_instructions: "",
  });

  useEffect(() => {
    loadDescription();
  }, [productId]);

  const loadDescription = async () => {
    setLoading(true);
    try {
      const data = await getProductDescription(token, productId);
      if (data && data.id) {
        setForm({
          description: data.description || "",
          ingredients: data.ingredients || "",
          nutrition_facts: data.nutrition_facts ? JSON.stringify(data.nutrition_facts, null, 2) : "",
          benefits: data.benefits || "",
          storage_instructions: data.storage_instructions || "",
        });
      }
    } catch (error) {
      console.error("Failed to load description:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const dataToSave: any = {
        description: form.description || undefined,
        ingredients: form.ingredients || undefined,
        benefits: form.benefits || undefined,
        storage_instructions: form.storage_instructions || undefined,
      };

      // Parse nutrition facts if provided
      if (form.nutrition_facts.trim()) {
        try {
          dataToSave.nutrition_facts = JSON.parse(form.nutrition_facts);
        } catch (e) {
          toast({
            title: "Invalid JSON",
            description: "Nutrition facts must be valid JSON format",
            variant: "destructive",
          });
          return;
        }
      }

      await upsertProductDescription(token, productId, dataToSave);
      toast({
        title: "Success",
        description: "Description saved successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save description",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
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
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <div className="space-y-4">
          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              placeholder="Enter detailed product description..."
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Ingredients */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ingredients
            </label>
            <textarea
              value={form.ingredients}
              onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
              rows={2}
              placeholder="List ingredients, separated by commas..."
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Benefits */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Benefits
            </label>
            <textarea
              value={form.benefits}
              onChange={(e) => setForm({ ...form, benefits: e.target.value })}
              rows={2}
              placeholder="Describe product benefits..."
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Storage Instructions */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Storage Instructions
            </label>
            <textarea
              value={form.storage_instructions}
              onChange={(e) => setForm({ ...form, storage_instructions: e.target.value })}
              rows={2}
              placeholder="Provide storage instructions..."
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Nutrition Facts (JSON) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nutrition Facts (JSON Format)
            </label>
            <div className="mb-2 text-xs text-gray-500">
              Example: {"{"}"calories": 100, "protein": "5g", "fat": "2g"{"}"}
            </div>
            <textarea
              value={form.nutrition_facts}
              onChange={(e) => setForm({ ...form, nutrition_facts: e.target.value })}
              rows={4}
              placeholder="Enter nutrition facts in JSON format..."
              className="font-mono w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Save Button */}
          <div className="pt-4">
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
            >
              {saving ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Description
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}