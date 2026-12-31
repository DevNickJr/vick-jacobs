import { apiClient } from "@/app/lib/api-client";

export interface AdminOverviewData {
  mongoConnected: boolean;
  mongoConfigured: boolean;
  firebaseConfigured: boolean;
  stats: {
    lookbookCount: number;
    productCount: number;
    bespokeCount: number;
    rtwOrderCount: number;
    consultationCount: number;
    totalRtwRevenueNgn: number;
  };
  bespokeOrders: Array<{
    id: string;
    orderCode: string;
    fullName: string;
    phone: string;
    city: string;
    styleType: string;
    fabricPreference: string;
    unit: "in" | "cm";
    measurements: Record<string, string>;
    notes?: string;
    status: string;
    createdAt: string;
  }>;
  rtwOrders: Array<{
    id: string;
    orderNumber: string;
    paymentReference: string;
    customerName: string;
    phone: string;
    state: string;
    totalNgn: number;
    status: string;
    items: Array<{ name: string; size: string; quantity: number }>;
    createdAt: string;
  }>;
  consultations: Array<{
    id: string;
    bookingRef: string;
    fullName: string;
    phone: string;
    mode: string;
    serviceInterest: string;
    date: string;
    timeSlot: string;
    status: string;
  }>;
}

export const adminService = {
  async checkSession(): Promise<{ authenticated: boolean }> {
    const { data } = await apiClient.get<{ authenticated: boolean }>(
      "/admin/auth"
    );
    return data;
  },

  async login(password: string): Promise<{ authenticated: boolean }> {
    const { data } = await apiClient.post<{ authenticated: boolean }>(
      "/admin/auth",
      { password }
    );
    return data;
  },

  async logout(): Promise<void> {
    await apiClient.delete("/admin/auth");
  },

  async getOverview(): Promise<AdminOverviewData> {
    const { data } = await apiClient.get<AdminOverviewData>("/admin/overview");
    return data;
  },

  async createLookbookItem(payload: Record<string, unknown>) {
    const { data } = await apiClient.post("/admin/lookbook", payload);
    return data;
  },

  async updateLookbookItem(id: string, updates: Record<string, unknown>) {
    const { data } = await apiClient.patch(`/admin/lookbook/${id}`, updates);
    return data;
  },

  async deleteLookbookItem(id: string) {
    await apiClient.delete(`/admin/lookbook/${id}`);
  },

  async createProduct(payload: Record<string, unknown>) {
    const { data } = await apiClient.post("/admin/products", payload);
    return data;
  },

  async updateProduct(id: string, updates: Record<string, unknown>) {
    const { data } = await apiClient.patch(`/admin/products/${id}`, updates);
    return data;
  },

  async deleteProduct(id: string) {
    await apiClient.delete(`/admin/products/${id}`);
  },

  async updateOrderStatus(
    id: string,
    type: "rtw" | "bespoke",
    status: string
  ) {
    const { data } = await apiClient.patch(`/admin/orders/${id}`, {
      type,
      status,
    });
    return data;
  },

  async updateConsultationStatus(id: string, status: string) {
    const { data } = await apiClient.patch(`/admin/consultations/${id}`, {
      status,
    });
    return data;
  },
};
