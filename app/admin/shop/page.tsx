"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Pencil, Plus, Save, Trash2, Upload, X } from "lucide-react";
import { useProducts } from "@/app/hooks/use-shop";
import { adminService } from "@/app/services/admin.service";
import { uploadAtelierMedia } from "@/app/lib/firebase";
import { formatNaira } from "@/app/lib/utils";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Textarea } from "@/app/components/ui/textarea";
import type { Product } from "@/app/types/atelier";

export default function AdminShopPage() {
  const qc = useQueryClient();
  const { data: products = [] } = useProducts("All");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Traditional / Native");
  const [price, setPrice] = useState("");
  const [fabric, setFabric] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState("");
  const [leadTime, setLeadTime] = useState("Dispatches in 48 hours from Amassoma");
  const [uploadPct, setUploadPct] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setCategory("Traditional / Native");
    setPrice("");
    setFabric("");
    setDesc("");
    setImage("");
    setLeadTime("Dispatches in 48 hours from Amassoma");
  };

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setName(product.name);
    setCategory(product.category);
    setPrice(String(product.priceNgn));
    setFabric(product.fabric);
    setDesc(product.description);
    setImage(product.image);
    setLeadTime(product.leadTime || "Dispatches in 48 hours from Amassoma");
    setFeedback(null);
  };

  const handleUpload = async (file: File) => {
    try {
      setUploadPct(0);
      const url = await uploadAtelierMedia(file, "products", (pct) =>
        setUploadPct(pct)
      );
      setImage(url);
      setUploadPct(null);
    } catch (err) {
      setUploadPct(null);
      setFeedback(
        err instanceof Error ? err.message : "Firebase upload failed."
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSaving(true);
    try {
      const payload = {
        name,
        category,
        priceNgn: Number(price),
        fabric,
        description: desc,
        image,
        leadTime,
      };

      if (editingId) {
        await adminService.updateProduct(editingId, payload);
        setFeedback("Ready-to-Wear piece updated in MongoDB.");
      } else {
        await adminService.createProduct({
          ...payload,
          sizes: ["S", "M", "L", "XL", "XXL"],
          inStock: true,
        });
        setFeedback("Ready-to-Wear piece added to MongoDB.");
      }

      resetForm();
      qc.invalidateQueries({ queryKey: ["products"] });
      qc.invalidateQueries({ queryKey: ["admin-overview"] });
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Failed to save product."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-6">
        <Badge variant="gold">Firebase Storage + MongoDB</Badge>
        <h1 className="mt-2 font-serif text-4xl font-medium">
          Shop Inventory
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Add Ready-to-Wear pieces, edit names, prices, and descriptions, or
          toggle stock availability.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 border border-border bg-surface-elevated p-6 lg:col-span-5"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif text-2xl">
              {editingId ? "Edit Ready-to-Wear Piece" : "Add Ready-to-Wear Piece"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                Cancel
              </button>
            )}
          </div>
          <div className="space-y-1.5">
            <Label>Piece Name</Label>
            <Input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Obsidian Silk Senator"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Category</Label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="flex h-11 w-full border border-border bg-surface-elevated px-3 text-sm"
              >
                <option value="Traditional / Native">
                  Traditional / Native
                </option>
                <option value="Formal Suits">Formal Suits</option>
                <option value="Casual Luxury">Casual Luxury</option>
                <option value="Streetwear">Streetwear</option>
                <option value="Shirts & Trousers">Shirts &amp; Trousers</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Price (NGN)</Label>
              <Input
                required
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="40000"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Fabric</Label>
            <Input
              required
              value={fabric}
              onChange={(e) => setFabric(e.target.value)}
              placeholder="Super 140s Wool-Blend"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Lead Time</Label>
            <Input
              value={leadTime}
              onChange={(e) => setLeadTime(e.target.value)}
              placeholder="Dispatches in 48 hours from Amassoma"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Image URL or Upload to Firebase</Label>
            <Input
              required
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://... or upload below"
            />
            <label className="mt-2 inline-flex cursor-pointer items-center gap-2 border border-border bg-surface px-3 py-2 text-xs hover:border-charcoal">
              <Upload className="h-3.5 w-3.5 text-gold" />
              <span>
                {uploadPct !== null
                  ? `Uploading ${uploadPct}%...`
                  : "Upload Product Image to Firebase"}
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUpload(f);
                }}
              />
            </label>
          </div>
          <div className="space-y-1.5">
            <Label>Description</Label>
            <Textarea
              required
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Garment cut, hardware, and sizing notes..."
            />
          </div>
          {feedback && (
            <p className="flex items-center gap-1.5 text-xs text-brown">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {feedback}
            </p>
          )}
          <Button type="submit" className="w-full" disabled={saving}>
            {editingId ? (
              <>
                <Save className="h-4 w-4" />
                {saving ? "Saving Changes..." : "Save Changes"}
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                {saving ? "Adding..." : "Add to Ready-to-Wear Shop"}
              </>
            )}
          </Button>
        </form>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 content-start">
          {products.map((product) => (
            <div
              key={product.id}
              className={`flex gap-4 border p-4 bg-surface-elevated ${
                editingId === product.id ? "border-gold ring-1 ring-gold" : "border-border"
              }`}
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-24 w-20 shrink-0 object-cover object-top bg-surface"
              />
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase text-gold">
                    {formatNaira(product.priceNgn)} · {product.category}
                  </p>
                  <h3 className="font-serif text-lg leading-snug">
                    {product.name}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => startEdit(product)}
                    className="inline-flex items-center gap-1 text-xs text-foreground hover:text-gold cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await adminService.updateProduct(product.id, {
                        inStock: !product.inStock,
                      });
                      qc.invalidateQueries({ queryKey: ["products"] });
                    }}
                    className="font-mono text-[10px] uppercase underline cursor-pointer"
                  >
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await adminService.deleteProduct(product.id);
                      if (editingId === product.id) resetForm();
                      qc.invalidateQueries({ queryKey: ["products"] });
                      qc.invalidateQueries({
                        queryKey: ["admin-overview"],
                      });
                    }}
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
