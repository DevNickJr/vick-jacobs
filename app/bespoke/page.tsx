"use client";

import { useMemo, useState } from "react";
import {
  flexRender,
  tableFeatures,
  useTable,
  type ColumnDef,
} from "@tanstack/react-table";
import {
  CheckCircle2,
  HelpCircle,
  ImagePlus,
  Ruler,
  Trash2,
} from "lucide-react";
import { MEASUREMENT_FIELDS } from "@/app/data/atelier-data";
import { useSubmitBespoke } from "@/app/hooks/use-bespoke";
import { buildWhatsAppUrl } from "@/app/lib/utils";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Textarea } from "@/app/components/ui/textarea";
import type {
  BespokeMeasurements,
  BespokeOrderResponse,
  MeasurementField,
} from "@/app/types/atelier";

const STYLE_OPTIONS = [
  "Signature Senator Two-Piece",
  "Ceremonial Embroidered Senator",
  "Double-Breasted Full-Canvas Suit",
  "Single-Breasted Bespoke Suit",
  "Hand-Loomed Linen & Gurkha Set",
  "Bespoke Dress Shirt & Trousers",
];

const FABRIC_OPTIONS = [
  "Italian Cashmere-Cotton (Senator)",
  "Super 150s Wool-Silk (Suiting)",
  "Mercerized Cotton-Linen",
  "Belgian Hand-Loomed Linen",
  "Client-Provided Fabric (Consult Atelier)",
];

const INITIAL_MEASUREMENTS: BespokeMeasurements = {
  neck: "",
  chest: "",
  shoulder: "",
  waist: "",
  hip: "",
  sleeve: "",
  tunicLength: "",
  trouserOutseam: "",
  thigh: "",
};

export default function BespokePage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Yenagoa, Bayelsa");
  const [styleType, setStyleType] = useState(STYLE_OPTIONS[0]);
  const [fabricPreference, setFabricPreference] = useState(FABRIC_OPTIONS[0]);
  const [occasionDate, setOccasionDate] = useState("");
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const [measurements, setMeasurements] =
    useState<BespokeMeasurements>(INITIAL_MEASUREMENTS);
  const [notes, setNotes] = useState("");
  const [inspirationImages, setInspirationImages] = useState<
    { name: string; dataUrl: string }[]
  >([]);
  const [activeGuide, setActiveGuide] = useState<MeasurementField>(
    MEASUREMENT_FIELDS[1]
  );
  const [confirmation, setConfirmation] =
    useState<BespokeOrderResponse | null>(null);

  const submitBespoke = useSubmitBespoke();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files)
      .slice(0, 4)
      .forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            setInspirationImages((prev) => [
              ...prev.slice(0, 3),
              { name: file.name, dataUrl: reader.result as string },
            ]);
          }
        };
        reader.readAsDataURL(file);
      });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await submitBespoke.mutateAsync({
      fullName,
      email,
      phone,
      city,
      styleType,
      fabricPreference,
      occasionDate: occasionDate || undefined,
      unit,
      measurements,
      notes: notes || undefined,
      inspirationImages,
    });
    setConfirmation(res);
  };

  // TanStack Table v9 for Measurement & Bespoke Ease Reference
  const features = useMemo(() => tableFeatures({}), []);
  const columns = useMemo<ColumnDef<typeof features, MeasurementField>[]>(
    () => [
      {
        accessorKey: "label",
        header: "Anatomical Point",
        cell: (info) => (
          <span className="font-medium text-foreground">
            {String(info.getValue())}
          </span>
        ),
      },
      {
        accessorKey: "standardM",
        header: "Size M (in)",
        cell: (info) => (
          <span className="font-mono text-xs">{String(info.getValue())}&quot;</span>
        ),
      },
      {
        accessorKey: "standardL",
        header: "Size L (in)",
        cell: (info) => (
          <span className="font-mono text-xs">{String(info.getValue())}&quot;</span>
        ),
      },
      {
        accessorKey: "bespokeAllowance",
        header: "Atelier Pattern Ease",
        cell: (info) => (
          <span className="font-mono text-xs text-brown">
            {String(info.getValue())}
          </span>
        ),
      },
    ],
    []
  );

  const table = useTable<typeof features, MeasurementField>({
    features,
    data: MEASUREMENT_FIELDS,
    columns,
  });

  if (confirmation) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 lg:py-28">
        <div className="border border-border bg-surface-elevated p-8 sm:p-12 space-y-6">
          <div className="inline-flex items-center gap-2 border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-brown">
            <CheckCircle2 className="h-3.5 w-3.5 text-gold" />
            Commission Dossier Logged
          </div>
          <h1 className="font-serif text-4xl font-medium">
            Thank you, {confirmation.summary.fullName}.
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Your bespoke specification has been received by our Master Cutter in
            Yenagoa. Reference Code:{" "}
            <strong className="font-mono text-foreground">
              {confirmation.orderCode}
            </strong>
            .
          </p>

          <div className="grid gap-4 border-y border-border py-5 text-sm sm:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Garment Style
              </p>
              <p className="mt-1 font-medium">
                {confirmation.summary.styleType}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Estimated Timeline
              </p>
              <p className="mt-1 font-medium">
                {confirmation.estimatedTimeline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(
                `Hello Vick Jacobs Atelier, I just submitted Bespoke Commission ${confirmation.orderCode} for ${confirmation.summary.styleType}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="gold">Confirm via WhatsApp</Button>
            </a>
            <Button
              variant="outline"
              onClick={() => {
                setConfirmation(null);
                setMeasurements(INITIAL_MEASUREMENTS);
              }}
            >
              Submit Another Order
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      <div className="max-w-2xl space-y-4">
        <Badge variant="gold">Made-to-Measure &amp; Bespoke</Badge>
        <h1 className="font-serif text-5xl font-medium tracking-tight sm:text-6xl">
          Bespoke Commission
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          Select your silhouette, enter your body measurements using our
          interactive guide, and attach inspiration photos. Our Yenagoa pattern
          makers review every specification personally.
        </p>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        {/* Left: Bespoke Order & Measurement Form */}
        <form onSubmit={handleSubmit} className="space-y-10 lg:col-span-7">
          {/* 1. Client Details */}
          <section className="space-y-5 border border-border bg-surface-elevated p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-medium">
              01 · Client &amp; Style Specification
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="bsp-name">Full Name</Label>
                <Input
                  id="bsp-name"
                  required
                  placeholder="e.g. Pereowei Douglas"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="bsp-phone">Phone / WhatsApp</Label>
                <Input
                  id="bsp-phone"
                  required
                  placeholder="+234 803 000 0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="bsp-email">Email</Label>
                <Input
                  id="bsp-email"
                  type="email"
                  required
                  placeholder="client@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="bsp-city">City / State</Label>
                <Input
                  id="bsp-city"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="bsp-style">Garment Style</Label>
                <select
                  id="bsp-style"
                  value={styleType}
                  onChange={(e) => setStyleType(e.target.value)}
                  className="flex h-11 w-full border border-border bg-surface-elevated px-3 text-sm text-foreground focus-visible:outline-none focus-visible:border-gold"
                >
                  {STYLE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="bsp-fabric">Fabric Preference</Label>
                <select
                  id="bsp-fabric"
                  value={fabricPreference}
                  onChange={(e) => setFabricPreference(e.target.value)}
                  className="flex h-11 w-full border border-border bg-surface-elevated px-3 text-sm text-foreground focus-visible:outline-none focus-visible:border-gold"
                >
                  {FABRIC_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="bsp-date">Target Event Date (Optional)</Label>
              <Input
                id="bsp-date"
                type="date"
                value={occasionDate}
                onChange={(e) => setOccasionDate(e.target.value)}
              />
            </div>
          </section>

          {/* 2. Body Measurements */}
          <section className="space-y-5 border border-border bg-surface-elevated p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Ruler className="h-5 w-5 text-gold" />
                <h2 className="font-serif text-2xl font-medium">
                  02 · Body Measurements
                </h2>
              </div>
              <div className="inline-flex border border-border">
                {(["in", "cm"] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    className={`px-3 py-1.5 font-mono text-[11px] uppercase cursor-pointer ${
                      unit === u
                        ? "bg-charcoal text-background"
                        : "bg-background text-muted-foreground"
                    }`}
                  >
                    {u === "in" ? "Inches (in)" : "Centimeters (cm)"}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {MEASUREMENT_FIELDS.map((field) => (
                <div key={field.key} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor={`m-${field.key}`}>
                      {field.label} ({unit})
                    </Label>
                    <button
                      type="button"
                      onClick={() => setActiveGuide(field)}
                      className="text-brown hover:text-foreground cursor-pointer"
                      title={`How to measure ${field.label}`}
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <Input
                    id={`m-${field.key}`}
                    type="number"
                    step="0.25"
                    placeholder={
                      unit === "in" ? String(field.standardM) : "e.g. 102"
                    }
                    value={measurements[field.key]}
                    onFocus={() => setActiveGuide(field)}
                    onChange={(e) =>
                      setMeasurements((prev) => ({
                        ...prev,
                        [field.key]: e.target.value,
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          </section>

          {/* 3. Inspiration Photo Upload */}
          <section className="space-y-5 border border-border bg-surface-elevated p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-medium">
              03 · Inspiration &amp; Tailoring Notes
            </h2>

            <div className="space-y-2">
              <Label htmlFor="bsp-upload">
                Upload Reference / Inspiration Photos (Up to 4)
              </Label>
              <label
                htmlFor="bsp-upload"
                className="flex cursor-pointer flex-col items-center justify-center border border-dashed border-border bg-surface/60 px-6 py-8 text-center transition-colors hover:border-charcoal"
              >
                <ImagePlus className="h-6 w-6 text-brown" />
                <span className="mt-2 text-xs font-medium uppercase tracking-[0.16em]">
                  Click to attach Senator, Suit, or Embroidery references
                </span>
                <span className="mt-1 text-xs text-muted-foreground">
                  JPG, PNG or WEBP
                </span>
                <input
                  id="bsp-upload"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>

              {inspirationImages.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {inspirationImages.map((img, i) => (
                    <div
                      key={`${img.name}-${i}`}
                      className="group relative aspect-square border border-border bg-surface"
                    >
                      <img
                        src={img.dataUrl}
                        alt={img.name}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setInspirationImages((prev) =>
                            prev.filter((_, idx) => idx !== i)
                          )
                        }
                        className="absolute right-1.5 top-1.5 border border-border bg-background/90 p-1 text-foreground cursor-pointer"
                        aria-label="Remove reference image"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="bsp-notes">
                Monogram, Collar, or Fit Preferences
              </Label>
              <Textarea
                id="bsp-notes"
                placeholder="e.g. Prefer a slightly higher Mandarin collar, concealed placket, and slim-tapered trouser hem."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            {submitBespoke.isError && (
              <p className="text-xs text-red-700">
                {submitBespoke.error.message}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={submitBespoke.isPending}
            >
              {submitBespoke.isPending
                ? "Logging Specification..."
                : "Submit Bespoke Commission"}
            </Button>
          </section>
        </form>

        {/* Right: Interactive Measurement Guide + TanStack Reference Table */}
        <aside className="space-y-8 lg:col-span-5">
          <div className="sticky top-28 space-y-8">
            <div className="border border-border bg-charcoal p-6 text-background sm:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-gold">
                Live Measurement Guide
              </p>
              <h3 className="mt-2 font-serif text-3xl">
                {activeGuide.label}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-background/80">
                {activeGuide.guide}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 font-mono text-xs">
                <div>
                  <span className="text-background/50">Standard M / L</span>
                  <p className="mt-1 text-gold">
                    {activeGuide.standardM}&quot; / {activeGuide.standardL}&quot;
                  </p>
                </div>
                <div>
                  <span className="text-background/50">Pattern Allowance</span>
                  <p className="mt-1 text-background">
                    {activeGuide.bespokeAllowance}
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-border bg-surface-elevated p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brown">
                Atelier Block Reference
              </p>
              <h3 className="mt-1 font-serif text-2xl">
                Standard vs. Bespoke Ease
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    {table.getHeaderGroups().map((headerGroup) => (
                      <tr
                        key={headerGroup.id}
                        className="border-b border-border text-[10px] font-mono uppercase tracking-[0.14em] text-muted-foreground"
                      >
                        {headerGroup.headers.map((header) => (
                          <th key={header.id} className="py-2.5 pr-3 font-medium">
                            {header.isPlaceholder
                              ? null
                              : flexRender(
                                  header.column.columnDef.header,
                                  header.getContext()
                                )}
                          </th>
                        ))}
                      </tr>
                    ))}
                  </thead>
                  <tbody className="divide-y divide-border/70">
                    {table.getRowModel().rows.map((row) => (
                      <tr
                        key={row.id}
                        onClick={() => setActiveGuide(row.original)}
                        className="cursor-pointer transition-colors hover:bg-surface"
                      >
                        {row.getAllCells().map((cell) => (
                          <td key={cell.id} className="py-2.5 pr-3">
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
