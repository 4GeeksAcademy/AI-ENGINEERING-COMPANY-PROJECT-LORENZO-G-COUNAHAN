"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import CandidateForm from "@/components/CandidateForm";
import NotesPanel from "@/components/NotesPanel";
import { getRecord, patchRecord } from "@/lib/api";
import { errorMessage } from "@/lib/errors";
import { isCandidateStage, isCandidateStatus, stageLabels, statusLabels } from "@/lib/labels";
import type { CandidateRecord, CandidateStage, CandidateStatus } from "@/types/tracker";

export default function CandidateDetails({ id }: { id: string }) {
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const backHref = query ? `/?${query}` : "/";
  const [record, setRecord] = useState<CandidateRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [editing, setEditing] = useState(false);
  const [updating, setUpdating] = useState<"status" | "stage" | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    let active = true;

    async function loadRecord() {
      setLoading(true);
      setLoadError("");
      setRecord(null);
      try {
        const result = await getRecord(id);
        if (active) {
          setRecord(result);
        }
      } catch (error) {
        if (active) {
          setLoadError(errorMessage(error));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadRecord();
    return () => {
      active = false;
    };
  }, [id]);

  async function updateStatus(value: string) {
    if (!isCandidateStatus(value) || !record) {
      setFeedback({ type: "error", message: "Selecciona un estado válido." });
      return;
    }

    setUpdating("status");
    setFeedback(null);
    try {
      const updated = await patchRecord(record.id, {
        status: value as CandidateStatus,
      });
      setRecord(updated);
      setFeedback({ type: "success", message: "El estado se actualizó." });
    } catch (error) {
      setFeedback({ type: "error", message: errorMessage(error) });
    } finally {
      setUpdating(null);
    }
  }

  async function updateStage(value: string) {
    if (!isCandidateStage(value) || !record) {
      setFeedback({ type: "error", message: "Selecciona una etapa válida." });
      return;
    }

    setUpdating("stage");
    setFeedback(null);
    try {
      const updated = await patchRecord(record.id, {
        stage: value as CandidateStage,
      });
      setRecord(updated);
      setFeedback({ type: "success", message: "La etapa se actualizó." });
    } catch (error) {
      setFeedback({ type: "error", message: errorMessage(error) });
    } finally {
      setUpdating(null);
    }
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <p role="status" className="rounded-lg border border-slate-200 bg-white p-6 text-slate-700">
          Cargando candidatura…
        </p>
      </main>
    );
  }

  if (loadError || !record) {
    return (
      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <Link href={backHref} className="font-medium text-emerald-800 hover:underline">
          ← Volver a candidaturas
        </Link>
        <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-6 text-red-800">
          No se pudo cargar la candidatura: {loadError || "No se recibieron datos."}
        </p>
      </main>
    );
  }

  function showValue(value: string | null) {
    return value || "No registrado";
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-5 py-10 sm:px-8">
      <Link href={backHref} className="font-medium text-emerald-800 hover:underline">
        ← Volver a candidaturas
      </Link>

      <header className="mb-7 mt-5 flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-800">
            Brasaland · People &amp; Talent
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            {record.full_name}
          </h1>
          <p className="mt-2 text-slate-600">{record.position}</p>
        </div>
        <button
          type="button"
          onClick={() => setEditing((current) => !current)}
          className="rounded-md border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50"
        >
          {editing ? "Cerrar edición" : "Editar candidatura"}
        </button>
      </header>

      {editing && (
        <div className="mb-6">
          <CandidateForm
            candidate={record}
            onCancel={() => setEditing(false)}
            onSaved={(updated) => {
              setRecord(updated);
              setEditing(false);
              setFeedback({ type: "success", message: "Los datos se actualizaron." });
            }}
          />
        </div>
      )}

      <section
        aria-labelledby="candidate-data-heading"
        className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
      >
        <h2 id="candidate-data-heading" className="text-lg font-semibold text-slate-900">
          Datos de la candidatura
        </h2>
        <dl className="mt-4 grid gap-5 sm:grid-cols-2">
          <DetailField label="Nombre completo">{record.full_name}</DetailField>
          <DetailField label="Email">
            <a className="text-emerald-800 underline" href={`mailto:${record.email}`}>
              {record.email}
            </a>
          </DetailField>
          <DetailField label="Teléfono">{record.phone}</DetailField>
          <DetailField label="Puesto">{record.position}</DetailField>
          <DetailField label="LinkedIn">
            {record.linkedin_url ? (
              <a
                className="break-all text-emerald-800 underline"
                href={record.linkedin_url}
                target="_blank"
                rel="noreferrer"
              >
                Ver perfil
              </a>
            ) : (
              showValue(record.linkedin_url)
            )}
          </DetailField>
          <DetailField label="Enlace al CV">
            {record.cv_url ? (
              <a
                className="break-all text-emerald-800 underline"
                href={record.cv_url}
                target="_blank"
                rel="noreferrer"
              >
                Ver CV
              </a>
            ) : (
              showValue(record.cv_url)
            )}
          </DetailField>
          <DetailField label="Años de experiencia">
            {record.experience_years}
          </DetailField>
          <DetailField label="Fecha de aplicación">
            {new Date(record.applied_at).toLocaleDateString("es-CO")}
          </DetailField>
          <div>
            <dt className="text-sm font-medium text-slate-500">Estado</dt>
            <dd className="mt-1">
              <select
                aria-label="Cambiar estado"
                value={record.status}
                disabled={updating !== null}
                onChange={(event) => void updateStatus(event.target.value)}
                className="rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 disabled:opacity-60"
              >
                {Object.entries(statusLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-500">Etapa</dt>
            <dd className="mt-1">
              <select
                aria-label="Cambiar etapa"
                value={record.stage}
                disabled={updating !== null}
                onChange={(event) => void updateStage(event.target.value)}
                className="rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 disabled:opacity-60"
              >
                {Object.entries(stageLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </dd>
          </div>
        </dl>

        {updating && (
          <p role="status" className="mt-4 text-sm text-slate-600">
            Actualizando {updating === "status" ? "estado" : "etapa"}…
          </p>
        )}
        {feedback && (
          <p
            role={feedback.type === "error" ? "alert" : "status"}
            className={`mt-4 rounded-md p-3 text-sm ${
              feedback.type === "error"
                ? "bg-red-50 text-red-800"
                : "bg-emerald-50 text-emerald-900"
            }`}
          >
            {feedback.message}
          </p>
        )}
      </section>

      <div className="mt-6">
        <NotesPanel recordId={record.id} />
      </div>
    </main>
  );
}

function DetailField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-sm font-medium text-slate-500">{label}</dt>
      <dd className="mt-1 break-words text-slate-900">{children}</dd>
    </div>
  );
}
