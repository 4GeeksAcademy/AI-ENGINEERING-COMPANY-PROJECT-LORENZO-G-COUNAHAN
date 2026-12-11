import { Suspense } from "react";
import CandidateList from "@/components/CandidateList";

export default function Home() {
  return (
    <Suspense fallback={<p className="p-8 text-slate-700">Cargando candidaturas…</p>}>
      <CandidateList />
    </Suspense>
  );
}
