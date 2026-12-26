import { apiClient } from "@/app/lib/api-client";
import type {
  BespokeOrderPayload,
  BespokeOrderResponse,
} from "@/app/types/atelier";

export const bespokeService = {
  async submitCommission(
    payload: BespokeOrderPayload
  ): Promise<BespokeOrderResponse> {
    const { data } = await apiClient.post<BespokeOrderResponse>(
      "/bespoke",
      payload
    );
    return data;
  },
};
