"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Plus, Trash2, Upload } from "lucide-react";
import { useLookbook } from "@/app/hooks/use-lookbook";
import { adminService } from "@/app/services/admin.service";
import { uploadAtelierMedia } from "@/app/lib/firebase";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Textarea } from "@/app/components/ui/textarea";

export default function AdminLookbookPage() {
  const qc = useQueryClient();
  const { data: lookbookItems = [] } = useLookbook("All");

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] = useState("Traditional / Native");
  const [fabric, setFabric] = useState("");
  const [notes, setNotes] = useState("");
  const [image, setImage] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [uploadPct, setUploadPct] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleUpload = async (
    file: File,
    folder: "lookbook" | "videos",
    onUrl: (url: string) => void
  ) => {
    try {
      setUploadPct(0);
      const url = await uploadAtelierMedia(file, folder, (pct) =>
        setUploadPct(pct)
      );
      onUrl(url);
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
      await adminService.createLookbookItem({
        title,
        subtitle: subtitle || "Vick Jacobs Atelier",
        category,
        fabric,
        craftNotes: notes,
        image,
        videoUrl: videoUrl || undefined,
      });
      setTitle("");
      setSubtitle("");
      setFabric("");
      setNotes("");
      setImage("");
      setVideoUrl("");
      setFeedback("Lookbook plate published to MongoDB.");
      qc.invalidateQueries({ queryKey: ["lookbook"] });
      qc.invalidateQueries({ queryKey: ["admin-overview"] });
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Failed to save lookbook plate."
      );
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-6">
        <Badge variant="gold">Firebase Storage + MongoDB</Badge>
        <h1 className="mt-2 font-serif text-4xl font-medium">
          Lookbook &amp; Videos
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload high-resolution outfit plates and runway videos to Firebase
          Storage and publish them to the Lookbook.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleCreate}
          className="space-y-4 border border-border bg-surface-elevated p-6 lg:col-span-5"
        >
          <h2 className="font-serif text-2xl">Add Lookbook Plate</h2>
          <div className="space-y-1.5">
            <Label>Title</Label>
            <Input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Midnight Velvet Senator"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Subtitle</Label>
            <Input
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="e.g. Evening Ceremonial Edition"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Category</Label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="flex h-11 w-full border border-border bg-surface-elevated px-3 text-sm"
            >
              <option value="Traditional / Native">Traditional / Native</option>
              <option value="Formal Suits">Formal Suits</option>
              <option value="Casual Luxury">Casual Luxury</option>
              <option value="Streetwear">Streetwear</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <Label>Fabric</Label>
            <Input
              required
              value={fabric}
              onChange={(e) => setFabric(e.target.value)}
              placeholder="Italian Cashmere Blend"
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
                  : "Upload Image to Firebase"}
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUpload(f, "lookbook", setImage);
                }}
              />
            </label>
          </div>
          <div className="space-y-1.5">
            <Label>Optional Video URL or Upload MP4</Label>
            <Input
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="Optional MP4 URL"
            />
            <label className="mt-2 inline-flex cursor-pointer items-center gap-2 border border-border bg-surface px-3 py-2 text-xs hover:border-charcoal">
              <Upload className="h-3.5 w-3.5 text-gold" />
              <span>Upload Video to Firebase</span>
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUpload(f, "videos", setVideoUrl);
                }}
              />
            </label>
          </div>
          <div className="space-y-1.5">
            <Label>Craft Notes</Label>
            <Textarea
              required
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe stitching, collar, and fit..."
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
            Publish Lookbook Plate
          </Button>
        </form>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {lookbookItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 border border-border bg-surface-elevated p-4"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-24 w-20 shrink-0 object-cover bg-surface"
              />
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase text-gold">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-lg leading-snug">
                    {item.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await adminService.deleteLookbookItem(item.id);
                    qc.invalidateQueries({ queryKey: ["lookbook"] });
                    qc.invalidateQueries({ queryKey: ["admin-overview"] });
                  }}
                  className="inline-flex w-fit items-center gap-1 text-xs text-muted-foreground hover:text-red-700 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
