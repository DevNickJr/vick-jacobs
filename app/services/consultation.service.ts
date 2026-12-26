import { apiClient } from "@/app/lib/api-client";
import type {
  ConsultationPayload,
  ConsultationResponse,
} from "@/app/types/atelier";

export const consultationService = {
  async bookConsultation(
    payload: ConsultationPayload
  ): Promise<ConsultationResponse> {
    const { data } = await apiClient.post<ConsultationResponse>(
      "/consultations",
      payload
    );
    return data;
  },
};
