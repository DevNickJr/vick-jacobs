import { apiClient } from "@/app/lib/api-client";
import type { LookbookItem } from "@/app/types/atelier";

export const lookbookService = {
  async getLookbook(category = "All"): Promise<LookbookItem[]> {
    const { data } = await apiClient.get<{ items: LookbookItem[] }>(
      "/lookbook",
      {
        params: { category },
      }
    );
    return data.items;
  },
};
