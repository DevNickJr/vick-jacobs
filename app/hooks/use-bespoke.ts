import { useMutation } from "@tanstack/react-query";
import { bespokeService } from "@/app/services/bespoke.service";
import type { BespokeOrderPayload } from "@/app/types/atelier";

export function useSubmitBespoke() {
  return useMutation({
    mutationFn: (payload: BespokeOrderPayload) =>
      bespokeService.submitCommission(payload),
  });
}
