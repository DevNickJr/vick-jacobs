import { useQuery } from "@tanstack/react-query";
import { lookbookService } from "@/app/services/lookbook.service";

export function useLookbook(category: string) {
  return useQuery({
    queryKey: ["lookbook", category],
    queryFn: () => lookbookService.getLookbook(category),
  });
}
