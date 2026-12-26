export type StyleCategory =
  | "Traditional / Native"
  | "Formal Suits"
  | "Casual Luxury"
  | "Streetwear";

export interface LookbookItem {
  id: string;
  title: string;
  subtitle: string;
  category: StyleCategory;
  fabric: string;
  origin: string;
  craftNotes: string;
  image: string;
  gallery?: string[];
  aspect: "portrait" | "tall" | "square";
  featured?: boolean;
}

export type GarmentSize = "S" | "M" | "L" | "XL" | "XXL";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: StyleCategory | "Shirts & Trousers";
  priceNgn: number;
  fabric: string;
  description: string;
  image: string;
  sizes: GarmentSize[];
  inStock: boolean;
  leadTime: string;
}

export interface CartItem {
  product: Product;
  size: GarmentSize;
  quantity: number;
}

export interface MeasurementField {
  key: keyof BespokeMeasurements;
  label: string;
  unit: "in" | "cm";
  guide: string;
  standardM: number;
  standardL: number;
  bespokeAllowance: string;
}

export interface BespokeMeasurements {
  neck: string;
  chest: string;
  shoulder: string;
  waist: string;
  hip: string;
  sleeve: string;
  tunicLength: string;
  trouserOutseam: string;
  thigh: string;
}

export interface BespokeOrderPayload {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  styleType: string;
  fabricPreference: string;
  occasionDate?: string;
  unit: "in" | "cm";
  measurements: BespokeMeasurements;
  notes?: string;
  inspirationImages: { name: string; dataUrl: string }[];
}

export interface BespokeOrderResponse {
  orderCode: string;
  status: "Received — Pending Atelier Review";
  estimatedTimeline: string;
  createdAt: string;
  summary: BespokeOrderPayload;
}

export interface ConsultationPayload {
  fullName: string;
  email: string;
  phone: string;
  mode: "In-Person (Amassoma Atelier)" | "Virtual Video Fitting";
  serviceInterest: string;
  date: string;
  timeSlot: string;
  notes?: string;
}

export interface ConsultationResponse {
  bookingRef: string;
  status: "Confirmed";
  createdAt: string;
  details: ConsultationPayload;
}

export interface RtwOrderPayload {
  customerName: string;
  email: string;
  phone: string;
  deliveryAddress: string;
  state: string;
  items: {
    productId: string;
    name: string;
    size: GarmentSize;
    quantity: number;
    unitPriceNgn: number;
  }[];
  totalNgn: number;
  paymentMethod: "Bank Transfer";
}

export interface RtwOrderResponse {
  orderNumber: string;
  paymentReference: string;
  status: "Awaiting Transfer Confirmation";
  totalNgn: number;
  bankDetails: {
    bankName: string;
    accountName: string;
    accountNumber: string;
  };
  createdAt: string;
}
