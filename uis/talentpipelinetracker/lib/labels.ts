import type { CandidateStage, CandidateStatus } from "@/types/tracker";

export const statusLabels: Record<CandidateStatus, string> = {
  received: "Recibida",
  in_progress: "En proceso",
  selected: "Seleccionada",
  discarded: "Descartada",
};

export const stageLabels: Record<CandidateStage, string> = {
  pending: "Pendiente de revisión",
  review: "En revisión",
  personal_interview: "Entrevista personal",
  technical_interview: "Entrevista técnica",
  offer_presented: "Oferta presentada",
};

export function isCandidateStatus(value: string | null): value is CandidateStatus {
  return value !== null && Object.hasOwn(statusLabels, value);
}

export function isCandidateStage(value: string | null): value is CandidateStage {
  return value !== null && Object.hasOwn(stageLabels, value);
}
