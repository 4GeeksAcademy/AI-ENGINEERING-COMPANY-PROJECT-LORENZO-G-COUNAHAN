import { Suspense } from "react";
import CandidateDetails from "@/components/CandidateDetails";

export const instant = false;

export default async function CandidatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <Suspense fallback={<p className="p-8 text-slate-700">Cargando candidatura…</p>}>
      <CandidateDetails id={id} />
    </Suspense>
  );
}
