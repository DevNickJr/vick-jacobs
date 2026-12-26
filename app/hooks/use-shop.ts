import { useMutation, useQuery } from "@tanstack/react-query";
import { shopService } from "@/app/services/shop.service";
import type { RtwOrderPayload } from "@/app/types/atelier";

export function useProducts(category: string) {
  return useQuery({
    queryKey: ["products", category],
    queryFn: () => shopService.getProducts(category),
  });
}

export function useCreateOrder() {
  return useMutation({
    mutationFn: (payload: RtwOrderPayload) => shopService.createOrder(payload),
  });
}
