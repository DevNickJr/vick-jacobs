import { useMutation } from "@tanstack/react-query";
import { consultationService } from "@/app/services/consultation.service";
import type { ConsultationPayload } from "@/app/types/atelier";

export function useBookConsultation() {
  return useMutation({
    mutationFn: (payload: ConsultationPayload) =>
      consultationService.bookConsultation(payload),
  });
}
