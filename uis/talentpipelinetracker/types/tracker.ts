export const candidateStatuses = [
  "received",
  "in_progress",
  "selected",
  "discarded",
] as const;

export type CandidateStatus = (typeof candidateStatuses)[number];

export const candidateStages = [
  "pending",
  "review",
  "personal_interview",
  "technical_interview",
  "offer_presented",
] as const;

export type CandidateStage = (typeof candidateStages)[number];

export type CandidateFormValues = {
  full_name: string;
  email: string;
  phone: string;
  position: string;
  linkedin_url: string | null;
  cv_url: string | null;
  experience_years: number;
};

export type CandidateNote = {
  id: string;
  record_id: string;
  content: string;
  created_at: string;
};

export type CandidateRecord = CandidateFormValues & {
  id: string;
  status: CandidateStatus;
  stage: CandidateStage;
  notes_count: number;
  applied_at: string;
  updated_at: string;
};

export type CandidateListRecord = CandidateRecord & {
  notes?: CandidateNote[];
};

export type RecordsPage = {
  data: CandidateListRecord[];
  page: number;
  limit: number;
  total: number;
};

export type CandidatePatch = {
  status?: CandidateStatus;
  stage?: CandidateStage;
};
