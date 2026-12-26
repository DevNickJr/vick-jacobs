"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Plus, Trash2, Upload } from "lucide-react";
import { useProducts } from "@/app/hooks/use-shop";
import { adminService } from "@/app/services/admin.service";
import { uploadAtelierMedia } from "@/app/lib/firebase";
import { formatNaira } from "@/app/lib/utils";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Textarea } from "@/app/components/ui/textarea";

export default function AdminShopPage() {
  const qc = useQueryClient();
  const { data: products = [] } = useProducts("All");

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Traditional / Native");
  const [price, setPrice] = useState("");
  const [fabric, setFabric] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState("");
  const [uploadPct, setUploadPct] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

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

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    try {
      await adminService.createProduct({
        name,
        category,
        priceNgn: Number(price),
        fabric,
        description: desc,
        image,
        sizes: ["S", "M", "L", "XL", "XXL"],
        inStock: true,
      });
      setName("");
      setPrice("");
      setFabric("");
      setDesc("");
      setImage("");
      setFeedback("Ready-to-Wear piece added to MongoDB.");
      qc.invalidateQueries({ queryKey: ["products"] });
      qc.invalidateQueries({ queryKey: ["admin-overview"] });
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Failed to save product."
      );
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
          Add Ready-to-Wear pieces, upload product photography, and toggle stock
          availability.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleCreate}
          className="space-y-4 border border-border bg-surface-elevated p-6 lg:col-span-5"
        >
          <h2 className="font-serif text-2xl">Add Ready-to-Wear Piece</h2>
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
                placeholder="185000"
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
          <Button type="submit" className="w-full">
            <Plus className="h-4 w-4" />
            Add to Ready-to-Wear Shop
          </Button>
        </form>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex gap-4 border border-border bg-surface-elevated p-4"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-24 w-20 shrink-0 object-cover bg-surface"
              />
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase text-gold">
                    {formatNaira(product.priceNgn)}
                  </p>
                  <h3 className="font-serif text-lg leading-snug">
                    {product.name}
                  </h3>
                </div>
                <div className="flex items-center gap-4">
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
                      qc.invalidateQueries({ queryKey: ["products"] });
                      qc.invalidateQueries({ queryKey: ["admin-overview"] });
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
