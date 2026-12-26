import { apiClient } from "@/app/lib/api-client";
import type {
  Product,
  RtwOrderPayload,
  RtwOrderResponse,
} from "@/app/types/atelier";

export const shopService = {
  async getProducts(category = "All"): Promise<Product[]> {
    const { data } = await apiClient.get<{ products: Product[] }>("/products", {
      params: { category },
    });
    return data.products;
  },

  async createOrder(payload: RtwOrderPayload): Promise<RtwOrderResponse> {
    const { data } = await apiClient.post<RtwOrderResponse>("/orders", payload);
    return data;
  },
};
