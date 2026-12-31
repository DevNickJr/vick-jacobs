import type {
  LookbookItem,
  MeasurementField,
  Product,
} from "@/app/types/atelier";

export const ATELIER_BANK_DETAILS = {
  bankName: "Sterling Bank",
  accountName: "VICK JACOB'S CLOTHIER",
  accountNumber: "0148506331",
  atelierAddress: "Alamieyeseigha waterside, Efeke-ama, Amassoma, Bayelsa State",
  hours: "Monday – Saturday · 9:00 AM – 6:30 PM WAT",
};

export const FEATURED_COLLECTIONS = [
  {
    id: "col-senator",
    title: "The Sovereign Senator",
    category: "Traditional / Native" as const,
    tagline:
      "Hand-embroidered Senator kaftans, geometric chest motifs, and ceremonial native tailoring.",
    image: "/new-stuff/temp_image_77DA0C2A-9CA3-491A-9BB2-6F4C5AF7841D.WEBP",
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
    id: "col-streetwear",
    title: "Atelier Streetwear & Casual",
    category: "Streetwear" as const,
    tagline:
      "Textured bouclé tweed zip blousons, beaded camp-collar shirts, and relaxed wide-leg trousers.",
    image: "/vicks-clothier/web/Nick2.jpg",
    href: "/lookbook?category=Streetwear",
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: "lb-01",
    title: "Vick Jacobs Bouclé Tweed Jacket",
    subtitle: "Editorial Cover Edition",
    category: "Streetwear",
    fabric: "Hand-Woven Monochrome Bouclé Tweed",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Cropped boxy silhouette with brushed metallic front zipper, structured shirt collar, and full satin lining.",
    image: "/vicks-clothier/web/Nick12.jpg",
    aspect: "tall",
    featured: true,
  },
  {
    id: "lb-02",
    title: "Chalk-Stripe Clasp Two-Piece",
    subtitle: "Signature Vicky Jacobs Clothier",
    category: "Casual Luxury",
    fabric: "Superfine Charcoal Pinstripe Wool-Blend",
    origin: "Handcrafted in Amassoma",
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
    origin: "Handcrafted in Amassoma",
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
    category: "Streetwear",
    fabric: "Silk-Cotton Twill with Hand-Set Jet Beads",
    origin: "Handcrafted in Amassoma",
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
    category: "Casual Luxury",
    fabric: "Super 140s Chalk-Stripe Suiting",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Precision pattern-matched stripes across the shoulder yoke and chest placket with articulated sleeve pitch.",
    image: "/vicks-clothier/web/Nick6.jpg",
    aspect: "square",
  },
  {
    id: "lb-06",
    title: "Bouclé Duo & Wide-Pleat Trouser",
    subtitle: "Studio Portrait Series",
    category: "Streetwear",
    fabric: "Textured Cotton-Wool Bouclé & Gabardine",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Relaxed drop-shoulder zip jacket styled with deep double-pleated black gabardine trousers.",
    image: "/vicks-clothier/web/Nick1.jpg",
    aspect: "tall",
  },
  {
    id: "lb-07",
    title: "Camo-Jacquard Zip Overshirt",
    subtitle: "Contemporary Utility Streetwear",
    category: "Streetwear",
    fabric: "Heavyweight Pixel-Jacquard Cotton",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Mandarin-collar short-sleeve overshirt with exposed brass zip closure, cut for relaxed street styling.",
    image: "/latest/camo-with-cloth-rack.jpeg",
    gallery: [
      "/latest/camo-with-cloth-rack.jpeg",
      "/latest/camo.jpeg",
      "/vicks-clothier/web/Nick10.jpg",
    ],
    aspect: "portrait",
  },
  {
    id: "lb-08",
    title: "Espresso Silk-Piped Senator",
    subtitle: "Classic Amassoma Two-Piece",
    category: "Traditional / Native",
    fabric: "Italian Cashmere-Cotton Blend (320gsm)",
    origin: "Handcrafted in Amassoma",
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
    origin: "Amassoma Cutting Table, Bayelsa",
    craftNotes:
      "Hand-stitched buttonholes and pick-stitched waistcoat front edges with bespoke color-blocked buttons.",
    image: "/vicks-clothier/web/Nick8.jpg",
    aspect: "square",
  },
  {
    id: "lb-10",
    title: "Dusty Rose Studded Resort Shirt",
    subtitle: "Limited Edition Capsule",
    category: "Streetwear",
    fabric: "Mercerized Rose-Taupe Poplin",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Tailored sleeveless camp-collar silhouette with contrast charcoal armhole binding and hand-placed beadwork.",
    image: "/vicks-clothier/web/Nick4-duo.jpg",
    aspect: "portrait",
  },
  {
    id: "lb-11",
    title: "Monochrome Tweed Studio Portrait",
    subtitle: "Black & White Archive",
    category: "Streetwear",
    fabric: "Monochrome Woven Tweed",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Clean architectural lines and crisp sleeve cuffing photographed in natural studio light.",
    image: "/vicks-clothier/web/Nick2.jpg",
    aspect: "portrait",
  },
  {
    id: "lb-12",
    title: "Emerald-Ground Crimson Study",
    subtitle: "Evening Resort Capsule",
    category: "Streetwear",
    fabric: "Crimson Silk-Cotton with Jet Trim",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Tailored sleeveless resort piece cut for coastal evenings in Bayelsa.",
    image: "/vicks-clothier/web/Nick11.jpg",
    aspect: "portrait",
  },
  {
    id: "lb-13",
    title: "Burgundy & Gold Geometric Senator",
    subtitle: "Multi-Angle Atelier Archive",
    category: "Traditional / Native",
    fabric: "Rich Oxblood Cashmere-Cotton with Gold Embroidery",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Architectural chest pocket motif paired with matching vertical placket embroidery and tailored trousers.",
    image: "/new-stuff/temp_image_77DA0C2A-9CA3-491A-9BB2-6F4C5AF7841D.WEBP",
    gallery: [
      "/new-stuff/temp_image_77DA0C2A-9CA3-491A-9BB2-6F4C5AF7841D.WEBP",
      "/new-stuff/temp_image_FD4EFD2D-90B4-448C-B9CC-5D146C05B157.WEBP",
      "/new-stuff/temp_image_BCC03ADB-405D-4B56-A8EA-A4F8F7A8ED2D.WEBP",
      "/new-stuff/temp_image_7A1B0CB5-D3BF-41BD-B6B9-082526FB88C1.WEBP",
    ],
    aspect: "tall",
  },
  {
    id: "lb-14",
    title: "Espresso Pinstripe Senator Kaftan",
    subtitle: "Multi-Angle Atelier Archive",
    category: "Traditional / Native",
    fabric: "Warm Espresso Tonal Pinstripe Wool-Cotton",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Bias-cut chest welt pocket with dark contrast trim and concealed placket.",
    image: "/new-stuff/temp_image_0892519E-BDAE-4D39-87AA-76AA7C8F3CED.WEBP",
    gallery: [
      "/new-stuff/temp_image_0892519E-BDAE-4D39-87AA-76AA7C8F3CED.WEBP",
      "/new-stuff/temp_image_17E6A110-0B5D-4E01-8DFA-148785A6CB94.WEBP",
      "/new-stuff/temp_image_444F47A9-8E02-48B7-A621-5E73BF9FF2B5.WEBP",
    ],
    aspect: "tall",
  },
  {
    id: "lb-15",
    title: "Crimson Ceremonial Senator",
    subtitle: "Multi-Angle Atelier Archive",
    category: "Traditional / Native",
    fabric: "Vibrant Crimson Cotton-Silk Twill",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Crisp three-quarter sleeve Senator tunic with geometric pocket embroidery and tapered trousers.",
    image: "/new-stuff/temp_image_4FA09BA8-409E-4776-B952-6EA4C013D93B.WEBP",
    gallery: [
      "/new-stuff/temp_image_4FA09BA8-409E-4776-B952-6EA4C013D93B.WEBP",
      "/new-stuff/temp_image_E5CB3CD2-28E5-43E3-AFF3-C164C0B85D24.WEBP",
      "/new-stuff/temp_image_6CBEA432-622D-4147-BD3E-5103982C058F.WEBP",
      "/new-stuff/temp_image_12EBFB9C-DBB1-4D3E-8BC1-2A1E1C5AD736.WEBP",
    ],
    aspect: "portrait",
  },
  {
    id: "lb-16",
    title: "Black & Cream V-Yoke Senator",
    subtitle: "Contemporary Color-Block Edition",
    category: "Traditional / Native",
    fabric: "Matte Black & Cream Suiting Wool",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Sharp notched V-neck cream yoke set into a tailored black tunic body.",
    image: "/new-stuff/temp_image_DF0BA1CE-B9F8-4423-9AB3-ED2CDA5CD21B.WEBP",
    gallery: [
      "/new-stuff/temp_image_DF0BA1CE-B9F8-4423-9AB3-ED2CDA5CD21B.WEBP",
      "/new-stuff/temp_image_DFB2D4E5-E554-4148-BA02-57311E2D3B44.WEBP",
      "/new-stuff/temp_image_D6BCF0F4-D961-42CD-A612-0034230D52F1.WEBP",
    ],
    aspect: "portrait",
  },
  {
    id: "lb-17",
    title: "Charcoal & Saffron Appliqué Senator",
    subtitle: "Artisanal Panel Study",
    category: "Traditional / Native",
    fabric: "Charcoal Wool-Crepe with Hand-Cut Saffron Panel",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Framed geometric chest appliqué with warm saffron-orange silk contrast.",
    image: "/new-stuff/temp_image_53D11B01-1078-4D4F-B7D1-9F120F6A09A4.WEBP",
    gallery: [
      "/new-stuff/temp_image_53D11B01-1078-4D4F-B7D1-9F120F6A09A4.WEBP",
      "/new-stuff/temp_image_92DA2873-8731-46EB-9EED-F4AB374C4E88.WEBP",
    ],
    aspect: "square",
  },
  {
    id: "lb-18",
    title: "Bayelsa Riverside Overshirt & Shorts",
    subtitle: "Multi-Angle Streetwear",
    category: "Streetwear",
    fabric: "Monochrome Plaid Cotton & Taupe Pleated Twill",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Relaxed boxy plaid overshirt paired with high-waisted tailored taupe shorts, photographed by the river in Bayelsa.",
    image: "/new-stuff/temp_image_9C536F43-39C6-49AE-A28F-B3875E95E10C.WEBP",
    gallery: [
      "/new-stuff/temp_image_9C536F43-39C6-49AE-A28F-B3875E95E10C.WEBP",
      "/new-stuff/temp_image_CEFC26AB-F05A-44A1-82AC-FBE171E39C7F.WEBP",
      "/new-stuff/temp_image_FF414A31-D83F-4524-B56E-A46F285D87D3.WEBP",
      "/new-stuff/temp_image_63139C11-BD36-4F64-A566-3445B5877831.WEBP",
    ],
    aspect: "tall",
  },
  {
    id: "lb-19",
    title: "Sand-Beige Wide-Pleat Trousers",
    subtitle: "Resort Tailoring",
    category: "Casual Luxury",
    fabric: "Lightweight Sand Cotton-Linen Twill",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Deep front-pleated wide-leg tailored trousers cut for effortless movement.",
    image: "/new-stuff/temp_image_9A56863C-F2CE-4FA1-AF3D-75C3B60E8F74.WEBP",
    gallery: [
      "/new-stuff/temp_image_9A56863C-F2CE-4FA1-AF3D-75C3B60E8F74.WEBP",
      "/new-stuff/temp_image_A2559F21-7126-4E50-A507-F2C497A5E563.WEBP",
    ],
    aspect: "portrait",
  },
  {
    id: "lb-20",
    title: "Ivory Jacquard Camp-Collar Set",
    subtitle: "Monochrome Resort Tailoring",
    category: "Casual Luxury",
    fabric: "Textured Ivory Jacquard & Crisp White Wool-Blend",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Short-sleeve ivory jacquard shirt styled with full-length tailored white trousers.",
    image: "/new-stuff/temp_image_244CE12E-E346-4B7C-A137-170101A774B9.WEBP",
    aspect: "portrait",
  },
  {
    id: "lb-21",
    title: "Wine Pinstripe Gurkha Trousers",
    subtitle: "Macro Tailoring & Hardware Study",
    category: "Casual Luxury",
    fabric: "Burgundy Chalk-Stripe Wool-Blend",
    origin: "Handcrafted in Amassoma",
    craftNotes:
      "Extended Gurkha waistband with solid brass buckle adjuster, crimson button closure, deep front pleats, and crisp welt pocket.",
    image: "/latest/trouser-purple2.jpeg",
    gallery: [
      "/latest/trouser-purple2.jpeg",
      "/latest/trouser-purple.jpeg",
    ],
    aspect: "square",
    featured: true,
  },
];

export interface AtelierReel {
  id: string;
  title: string;
  category: "Garment Showcases" | "Behind the Scenes & Founder";
  caption: string;
  src: string;
  poster?: string;
}

export const ATELIER_REELS: AtelierReel[] = [
  {
    id: "reel-01",
    title: "Espresso Pinstripe Senator",
    category: "Garment Showcases",
    caption: "Close-up drape and welt-pocket finishing straight off the rack.",
    src: "/new-stuff/v1c044g50000dcnuhtvog65qtrvt5vc0.MP4",
    poster: "/new-stuff/temp_image_0892519E-BDAE-4D39-87AA-76AA7C8F3CED.WEBP",
  },
  {
    id: "reel-02",
    title: "Teal Sovereign Two-Piece",
    category: "Garment Showcases",
    caption: "In-motion fit check of our tailored teal Senator ensemble.",
    src: "/new-stuff/export_1798322959430.MOV",
  },
  {
    id: "reel-03",
    title: "Behind the Stitch · Amassoma",
    category: "Behind the Scenes & Founder",
    caption: "Late-evening machine work and pattern precision in the studio.",
    src: "/new-stuff/v09044g40000cuca3fvog65urnpbokgg.MP4",
  },
  {
    id: "reel-04",
    title: "Founder GRWM · Off-Duty",
    category: "Behind the Scenes & Founder",
    caption: "Vick styling white pleated trousers and knitwear with personality.",
    src: "/new-stuff/v09044g40000cufjv3vog65ta6rp6ftg.MP4",
  },
  {
    id: "reel-05",
    title: "Atelier Fitting Session",
    category: "Garment Showcases",
    caption: "Live silhouette and proportion check before final pressing.",
    src: "/new-stuff/export_1798322355983.MOV",
  },
  {
    id: "reel-06",
    title: "The Amassoma Lookbook Reel",
    category: "Behind the Scenes & Founder",
    caption: "Extended studio moments, fittings, and finished pieces.",
    src: "/new-stuff/export_1798322379195.MOV",
  },
];

export const FOUNDER_BTS_STILLS = [
  {
    id: "bts-logo",
    title: "Vick Jacobs Atelier Crest",
    caption: "The signature VJ sewing-machine emblem.",
    image: "/new-stuff/temp_image_85DDEEE4-9023-4F64-8673-C817F6F007D9.WEBP",
  },
  {
    id: "bts-workshop",
    title: "At the Thread Wall",
    caption: "Measuring tape on shoulder, spools ready in Amassoma.",
    image: "/new-stuff/temp_image_697F4E07-9BE8-4D3A-9169-50F05914BFB6.WEBP",
  },
  {
    id: "bts-smile",
    title: "Off-Duty Founder",
    caption: "Good energy behind every bespoke stitch.",
    image: "/new-stuff/temp_image_AE6CB575-25D1-4179-85F8-CE00FC90BB95.WEBP",
  },
];

export const RTW_PRODUCTS: Product[] = [
  {
    id: "prod-pinstripe-clasp",
    slug: "charcoal-pinstripe-clasp-set",
    name: "Charcoal Pinstripe Clasp Two-Piece",
    category: "Casual Luxury",
    priceNgn: 45000,
    fabric: "Super 140s Chalk-Stripe Wool-Blend",
    description:
      "Signature Vick Jacobs short-sleeve tailored top with silver hook-and-bar clasp closures and matching tailored trousers.",
    image: "/vicks-clothier/web/Nick5.jpg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    leadTime: "Dispatches in 48 hours from Amassoma",
  },
  {
    id: "prod-boucle-jacket",
    slug: "monochrome-boucle-zip-jacket",
    name: "Monochrome Bouclé Tweed Jacket",
    category: "Streetwear",
    priceNgn: 42000,
    fabric: "Hand-Woven Cotton-Wool Bouclé",
    description:
      "Cropped architectural zip jacket with crisp shirt collar, metallic zip hardware, and breathable satin lining.",
    image: "/vicks-clothier/web/Nick2.jpg",
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    leadTime: "Dispatches in 48 hours from Amassoma",
  },
  {
    id: "prod-ivory-waistcoat",
    slug: "ivory-pinstripe-waistcoat-set",
    name: "Ivory Pinstripe Waistcoat & Trouser",
    category: "Formal Suits",
    priceNgn: 48000,
    fabric: "Cream Pinstripe Tropical Wool",
    description:
      "Sleeveless tailored waistcoat with artisanal corozo buttons paired with high-waisted pleated cream trousers.",
    image: "/vicks-clothier/web/Nick7.jpg",
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    leadTime: "Dispatches in 3 business days",
  },
  {
    id: "prod-camo-overshirt",
    slug: "camo-jacquard-zip-overshirt",
    name: "Camo-Jacquard Zip Overshirt",
    category: "Streetwear",
    priceNgn: 38000,
    fabric: "Heavyweight Pixel-Jacquard Cotton",
    description:
      "Modern Mandarin-collar short-sleeve overshirt with brass front zipper, cut for effortless street styling.",
    image: "/latest/camo.jpeg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    leadTime: "Dispatches in 24 hours from Amassoma",
  },
  {
    id: "prod-wine-gurkha-trousers",
    slug: "wine-pinstripe-gurkha-trousers",
    name: "Wine Pinstripe Gurkha Trousers",
    category: "Shirts & Trousers",
    priceNgn: 40000,
    fabric: "Burgundy Chalk-Stripe Wool-Blend",
    description:
      "High-waisted pleated Gurkha trousers featuring an extended waistband, brass buckle adjuster, and crisp welt pocket.",
    image: "/latest/trouser-purple2.jpeg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    leadTime: "Dispatches in 48 hours from Amassoma",
  },
  {
    id: "prod-crimson-camp",
    slug: "studded-camp-collar-shirt",
    name: "Hand-Studded Camp-Collar Shirt",
    category: "Streetwear",
    priceNgn: 35000,
    fabric: "Silk-Cotton Twill with Jet Beadwork",
    description:
      "Statement sleeveless camp-collar shirt featuring hand-applied tonal crystal studs and contrast piping.",
    image: "/vicks-clothier/web/Nick4.jpg",
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    leadTime: "Dispatches in 24 hours from Amassoma",
  },
  {
    id: "prod-burgundy-senator",
    slug: "burgundy-gold-senator-set",
    name: "Burgundy & Gold Geometric Senator",
    category: "Traditional / Native",
    priceNgn: 45000,
    fabric: "Oxblood Cashmere-Cotton with Gold Embroidery",
    description:
      "Tailored two-piece Senator kaftan with geometric gold pocket embroidery and matching trousers.",
    image: "/new-stuff/temp_image_77DA0C2A-9CA3-491A-9BB2-6F4C5AF7841D.WEBP",
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    leadTime: "Dispatches in 48 hours from Amassoma",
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
