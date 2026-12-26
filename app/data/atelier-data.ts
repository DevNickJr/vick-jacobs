import type {
  LookbookItem,
  MeasurementField,
  Product,
} from "@/app/types/atelier";

export const ATELIER_BANK_DETAILS = {
  bankName: "Zenith Bank Plc",
  accountName: "Vick Jacobs Bespoke Atelier Ltd",
  accountNumber: "1018472950",
  atelierAddress: "Suite 4, Kpansia Luxury Arcade, Yenagoa, Bayelsa State",
  hours: "Monday – Saturday · 9:00 AM – 6:30 PM WAT",
};

export const FEATURED_COLLECTIONS = [
  {
    id: "col-senator",
    title: "The Sovereign Two-Piece",
    category: "Traditional / Native" as const,
    tagline:
      "Chalk-stripe Senator & contemporary two-piece tailoring with signature metallic clasp closures.",
    image: "/vicks-clothier/web/Nick5.jpg",
    href: "/lookbook?category=Traditional+%2F+Native",
  },
  {
    id: "col-suits",
    title: "Savile Meets Bayelsa",
    category: "Formal Suits" as const,
    tagline:
      "Architectural pinstripe sets and hand-finished tailored waistcoats with jewel-tone horn buttons.",
    image: "/vicks-clothier/web/Nick7.jpg",
    href: "/lookbook?category=Formal+Suits",
  },
  {
    id: "col-casual",
    title: "Riviera Casual Luxury",
    category: "Casual Luxury" as const,
    tagline:
      "Textured bouclé tweed zip blousons, beaded camp-collar shirts, and relaxed wide-leg trousers.",
    image: "/vicks-clothier/web/Nick2.jpg",
    href: "/lookbook?category=Casual+Luxury",
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: "lb-01",
    title: "Vick Jacobs Bouclé Tweed Jacket",
    subtitle: "Editorial Cover Edition",
    category: "Casual Luxury",
    fabric: "Hand-Woven Monochrome Bouclé Tweed",
    origin: "Handcrafted in Yenagoa",
    craftNotes:
      "Cropped boxy silhouette with brushed metallic front zipper, structured shirt collar, and full satin lining.",
    image: "/vicks-clothier/web/Nick-12.jpg",
    aspect: "tall",
    featured: true,
  },
  {
    id: "lb-02",
    title: "Chalk-Stripe Clasp Two-Piece",
    subtitle: "Signature Vicky Jacobs Clothier",
    category: "Traditional / Native",
    fabric: "Superfine Charcoal Pinstripe Wool-Blend",
    origin: "Handcrafted in Yenagoa",
    craftNotes:
      "Short-sleeve tailored tunic featuring custom silver-tone hook-and-bar clasp closures paired with flared-drape pinstripe trousers.",
    image: "/vicks-clothier/web/Nick5.jpg",
    aspect: "tall",
    featured: true,
  },
  {
    id: "lb-03",
    title: "Ivory Chalk-Stripe Waistcoat Set",
    subtitle: "Bespoke Ceremonial Tailoring",
    category: "Formal Suits",
    fabric: "Cream Pinstripe Tropical Wool",
    origin: "Handcrafted in Yenagoa",
    craftNotes:
      "Sleeveless tailored waistcoat detailed with multi-tonal artisanal buttons and matching pleated cream trousers.",
    image: "/vicks-clothier/web/Nick7.jpg",
    aspect: "portrait",
    featured: true,
  },
  {
    id: "lb-04",
    title: "Crimson Studded Camp-Collar",
    subtitle: "Resort & Evening Statement",
    category: "Casual Luxury",
    fabric: "Silk-Cotton Twill with Hand-Set Jet Beads",
    origin: "Handcrafted in Yenagoa",
    craftNotes:
      "Sleeveless resort shirt featuring hand-applied tonal crystal studs along the notched lapel collar and curved hem.",
    image: "/vicks-clothier/web/Nick4.jpg",
    aspect: "portrait",
    featured: true,
  },
  {
    id: "lb-05",
    title: "Charcoal Pinstripe Lounge Set",
    subtitle: "Close-Up Tailoring Study",
    category: "Traditional / Native",
    fabric: "Super 140s Chalk-Stripe Suiting",
    origin: "Handcrafted in Yenagoa",
    craftNotes:
      "Precision pattern-matched stripes across the shoulder yoke and chest placket with articulated sleeve pitch.",
    image: "/vicks-clothier/web/Nick6.jpg",
    aspect: "square",
  },
  {
    id: "lb-06",
    title: "Bouclé Duo & Wide-Pleat Trouser",
    subtitle: "Studio Portrait Series",
    category: "Casual Luxury",
    fabric: "Textured Cotton-Wool Bouclé & Gabardine",
    origin: "Handcrafted in Yenagoa",
    craftNotes:
      "Relaxed drop-shoulder zip jacket styled with deep double-pleated black gabardine trousers.",
    image: "/vicks-clothier/web/Nick1.jpg",
    aspect: "tall",
  },
  {
    id: "lb-07",
    title: "Camo-Jacquard Zip Senator",
    subtitle: "Contemporary Native Utility",
    category: "Traditional / Native",
    fabric: "Heavyweight Pixel-Jacquard Cotton",
    origin: "Handcrafted in Yenagoa",
    craftNotes:
      "Mandarin-collar short-sleeve tunic with exposed brass zip closure, bridging heritage Senator structure with modern utility.",
    image: "/vicks-clothier/web/Nick10.jpg",
    aspect: "portrait",
  },
  {
    id: "lb-08",
    title: "Espresso Silk-Piped Senator",
    subtitle: "Classic Yenagoa Two-Piece",
    category: "Traditional / Native",
    fabric: "Italian Cashmere-Cotton Blend (320gsm)",
    origin: "Handcrafted in Yenagoa",
    craftNotes:
      "Hand-rolled Mandarin collar with tonal silk piping along the chest placket and French cuffs.",
    image: "/images/collection-senator.jpg",
    aspect: "tall",
  },
  {
    id: "lb-09",
    title: "Artisanal Button & Waistcoat Detail",
    subtitle: "Macro Craft Study",
    category: "Formal Suits",
    fabric: "Cream Pinstripe Wool & Corozo Buttons",
    origin: "Kpansia Cutting Table, Yenagoa",
    craftNotes:
      "Hand-stitched buttonholes and pick-stitched waistcoat front edges with bespoke color-blocked buttons.",
    image: "/vicks-clothier/web/Nick8.jpg",
    aspect: "square",
  },
  {
    id: "lb-10",
    title: "Dusty Rose Studded Resort Shirt",
    subtitle: "Limited Edition Capsule",
    category: "Casual Luxury",
    fabric: "Mercerized Rose-Taupe Poplin",
    origin: "Handcrafted in Yenagoa",
    craftNotes:
      "Tailored sleeveless camp-collar silhouette with contrast charcoal armhole binding and hand-placed beadwork.",
    image: "/vicks-clothier/web/Nick4-duo.jpg",
    aspect: "portrait",
  },
  {
    id: "lb-11",
    title: "Monochrome Tweed Studio Portrait",
    subtitle: "Black & White Archive",
    category: "Casual Luxury",
    fabric: "Monochrome Woven Tweed",
    origin: "Handcrafted in Yenagoa",
    craftNotes:
      "Clean architectural lines and crisp sleeve cuffing photographed in natural studio light.",
    image: "/vicks-clothier/web/Nick2.jpg",
    aspect: "portrait",
  },
  {
    id: "lb-12",
    title: "Emerald-Ground Crimson Study",
    subtitle: "Evening Resort Capsule",
    category: "Casual Luxury",
    fabric: "Crimson Silk-Cotton with Jet Trim",
    origin: "Handcrafted in Yenagoa",
    craftNotes:
      "Tailored sleeveless resort piece cut for coastal evenings in Bayelsa.",
    image: "/vicks-clothier/web/Nick-11.jpg",
    aspect: "portrait",
  },
];

export const RTW_PRODUCTS: Product[] = [
  {
    id: "prod-pinstripe-clasp",
    slug: "charcoal-pinstripe-clasp-set",
    name: "Charcoal Pinstripe Clasp Two-Piece",
    category: "Traditional / Native",
    priceNgn: 185000,
    fabric: "Super 140s Chalk-Stripe Wool-Blend",
    description:
      "Signature Vick Jacobs short-sleeve tailored top with silver hook-and-bar clasp closures and matching tailored trousers.",
    image: "/vicks-clothier/web/Nick5.jpg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    leadTime: "Dispatches in 48 hours from Yenagoa",
  },
  {
    id: "prod-boucle-jacket",
    slug: "monochrome-boucle-zip-jacket",
    name: "Monochrome Bouclé Tweed Jacket",
    category: "Casual Luxury",
    priceNgn: 165000,
    fabric: "Hand-Woven Cotton-Wool Bouclé",
    description:
      "Cropped architectural zip jacket with crisp shirt collar, metallic zip hardware, and breathable satin lining.",
    image: "/vicks-clothier/web/Nick2.jpg",
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    leadTime: "Dispatches in 48 hours from Yenagoa",
  },
  {
    id: "prod-ivory-waistcoat",
    slug: "ivory-pinstripe-waistcoat-set",
    name: "Ivory Pinstripe Waistcoat & Trouser",
    category: "Formal Suits",
    priceNgn: 210000,
    fabric: "Cream Pinstripe Tropical Wool",
    description:
      "Sleeveless tailored waistcoat with artisanal corozo buttons paired with high-waisted pleated cream trousers.",
    image: "/vicks-clothier/web/Nick7.jpg",
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    leadTime: "Dispatches in 3 business days",
  },
  {
    id: "prod-camo-senator",
    slug: "camo-jacquard-zip-senator",
    name: "Camo-Jacquard Zip Senator Shirt",
    category: "Traditional / Native",
    priceNgn: 120000,
    fabric: "Heavyweight Pixel-Jacquard Cotton",
    description:
      "Modern Mandarin-collar short-sleeve tunic with brass front zipper, designed for effortless native-utility styling.",
    image: "/vicks-clothier/web/Nick10.jpg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    leadTime: "Dispatches in 24 hours from Yenagoa",
  },
  {
    id: "prod-crimson-camp",
    slug: "studded-camp-collar-shirt",
    name: "Hand-Studded Camp-Collar Shirt",
    category: "Shirts & Trousers",
    priceNgn: 95000,
    fabric: "Silk-Cotton Twill with Jet Beadwork",
    description:
      "Statement sleeveless camp-collar shirt featuring hand-applied tonal crystal studs and contrast piping.",
    image: "/vicks-clothier/web/Nick4.jpg",
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    leadTime: "Dispatches in 24 hours from Yenagoa",
  },
  {
    id: "prod-rose-camp",
    slug: "rose-taupe-studded-shirt",
    name: "Rose-Taupe Studded Resort Shirt",
    category: "Shirts & Trousers",
    priceNgn: 95000,
    fabric: "Mercerized Rose-Taupe Poplin",
    description:
      "Tailored resort shirt with hand-placed jet beadwork along the collar and hem and dark contrast armhole trim.",
    image: "/vicks-clothier/web/Nick4-duo.jpg",
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    leadTime: "Dispatches in 48 hours from Yenagoa",
  },
];

export const MEASUREMENT_FIELDS: MeasurementField[] = [
  {
    key: "neck",
    label: "Neck",
    unit: "in",
    guide:
      "Wrap the tape around the base of your neck where a collar sits, leaving one finger of breathing room.",
    standardM: 15.5,
    standardL: 16.5,
    bespokeAllowance: "+0.25 in comfort ease",
  },
  {
    key: "chest",
    label: "Chest",
    unit: "in",
    guide:
      "Stand relaxed and measure horizontally around the fullest part of your chest, under the arms.",
    standardM: 40,
    standardL: 42,
    bespokeAllowance: "+2.5 in drape ease",
  },
  {
    key: "shoulder",
    label: "Shoulder Width",
    unit: "in",
    guide:
      "Measure across the upper back from the tip of one shoulder bone to the tip of the other.",
    standardM: 18,
    standardL: 19,
    bespokeAllowance: "Exact bone-to-bone",
  },
  {
    key: "waist",
    label: "Waist",
    unit: "in",
    guide:
      "Measure around your natural waistline (just above the navel) without sucking in your stomach.",
    standardM: 33,
    standardL: 35,
    bespokeAllowance: "+1.0 in trouser ease",
  },
  {
    key: "hip",
    label: "Hip / Seat",
    unit: "in",
    guide:
      "Stand with feet together and measure around the widest part of your seat/hips.",
    standardM: 40,
    standardL: 42,
    bespokeAllowance: "+2.0 in movement ease",
  },
  {
    key: "sleeve",
    label: "Sleeve Length",
    unit: "in",
    guide:
      "With your arm slightly bent at your side, measure from the shoulder seam down to your wrist bone.",
    standardM: 25,
    standardL: 25.5,
    bespokeAllowance: "+0.5 in cuff allowance",
  },
  {
    key: "tunicLength",
    label: "Tunic / Jacket Length",
    unit: "in",
    guide:
      "Measure from the base of the neck at the back straight down to mid-thigh (for Senator) or knuckle (for Jacket).",
    standardM: 32,
    standardL: 33.5,
    bespokeAllowance: "Custom proportion",
  },
  {
    key: "trouserOutseam",
    label: "Trouser Outseam",
    unit: "in",
    guide:
      "Measure from the top of your trouser waistband along the outside of your leg down to the shoe heel.",
    standardM: 41,
    standardL: 42,
    bespokeAllowance: "Includes 1.5 in hem turn-up",
  },
  {
    key: "thigh",
    label: "Thigh",
    unit: "in",
    guide:
      "Measure horizontally around the fullest part of your upper thigh, just below the crotch.",
    standardM: 24,
    standardL: 25.5,
    bespokeAllowance: "+1.5 in stride ease",
  },
];

export const CONSULTATION_TIME_SLOTS = [
  "10:00 AM WAT",
  "11:30 AM WAT",
  "1:30 PM WAT",
  "3:00 PM WAT",
  "4:30 PM WAT",
];
