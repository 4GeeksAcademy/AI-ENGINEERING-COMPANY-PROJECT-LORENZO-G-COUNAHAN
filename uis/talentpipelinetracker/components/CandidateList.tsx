"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import CandidateForm from "@/components/CandidateForm";
import { getAllRecords } from "@/lib/api";
import { errorMessage } from "@/lib/errors";
import {
  isCandidateStage,
  isCandidateStatus,
  stageLabels,
  statusLabels,
} from "@/lib/labels";
import type {
  CandidateRecord,
  CandidateStage,
  CandidateStatus,
} from "@/types/tracker";

function updateQuery(
  current: string,
  key: string,
  value: string,
): string {
  const params = new URLSearchParams(current);
  if (value) {
    params.set(key, value);
  } else {
    params.delete(key);
  }
  const query = params.toString();
  return query ? `/?${query}` : "/";
}

export default function CandidateList() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchString = searchParams.toString();
  const rawStatus = searchParams.get("status");
  const rawStage = searchParams.get("stage");
  const statusFilter: CandidateStatus | "" = isCandidateStatus(rawStatus)
    ? rawStatus
    : "";
  const stageFilter: CandidateStage | "" = isCandidateStage(rawStage)
    ? rawStage
    : "";
  const query = searchParams.get("q") ?? "";
  const [records, setRecords] = useState<CandidateRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [createFeedback, setCreateFeedback] = useState("");

  useEffect(() => {
    let active = true;

    async function loadRecords() {
      setLoading(true);
      setLoadError("");
      try {
        const result = await getAllRecords();
        if (active) {
          setRecords(result);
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

    void loadRecords();
    return () => {
      active = false;
    };
  }, []);

  const filteredRecords = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return records.filter((record) => {
      const matchesStatus = !statusFilter || record.status === statusFilter;
      const matchesStage = !stageFilter || record.stage === stageFilter;
      const matchesQuery =
        !normalizedQuery ||
        record.full_name.toLocaleLowerCase().includes(normalizedQuery) ||
        record.email.toLocaleLowerCase().includes(normalizedQuery);
      return matchesStatus && matchesStage && matchesQuery;
    });
  }, [query, records, stageFilter, statusFilter]);

  function changeFilter(key: "status" | "stage" | "q", value: string) {
    router.replace(updateQuery(searchString, key, value), { scroll: false });
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-5 py-10 sm:px-8">
      <header className="mb-9 border-b border-slate-200 pb-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-800">
          Brasaland · People &amp; Talent
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
          Talent Pipeline
        </h1>
        <p className="mt-2 text-slate-600">
          Proceso de selección · Asistente de Dirección · Medellín
        </p>
      </header>

      <section aria-labelledby="candidates-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="candidates-heading"
              className="text-xl font-semibold text-slate-900"
            >
              Candidaturas
            </h2>
            {!loading && !loadError && (
              <p className="mt-1 text-sm text-slate-600">
                {filteredRecords.length} de {records.length} candidaturas
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setShowCreateForm((current) => !current);
              setCreateFeedback("");
            }}
            className="rounded-md bg-emerald-800 px-4 py-2 font-semibold text-white hover:bg-emerald-900"
          >
            {showCreateForm ? "Cerrar formulario" : "Registrar candidatura"}
          </button>
        </div>

        {createFeedback && (
          <p role="status" className="mb-4 rounded-md bg-emerald-50 p-3 text-sm text-emerald-900">
            {createFeedback}
          </p>
        )}
        {showCreateForm && (
          <div className="mb-6">
            <CandidateForm
              onCancel={() => setShowCreateForm(false)}
              onSaved={(created) => {
                setRecords((current) => [created, ...current]);
                setShowCreateForm(false);
                setCreateFeedback("La candidatura se registró correctamente.");
              }}
            />
          </div>
        )}

        <div className="mb-5 flex flex-wrap items-end justify-end gap-4">
          <div className="grid w-full gap-3 sm:w-auto sm:grid-cols-3">
            <label className="text-sm font-medium text-slate-700">
              Buscar
              <input
                type="search"
                value={query}
                onChange={(event) => changeFilter("q", event.target.value)}
                placeholder="Nombre o email"
                className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-normal shadow-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Estado
              <select
                value={statusFilter}
                onChange={(event) => changeFilter("status", event.target.value)}
                className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-normal shadow-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
              >
                <option value="">Todos</option>
                {Object.entries(statusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium text-slate-700">
              Etapa
              <select
                value={stageFilter}
                onChange={(event) => changeFilter("stage", event.target.value)}
                className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-normal shadow-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
              >
                <option value="">Todas</option>
                {Object.entries(stageLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {loading && (
          <p
            role="status"
            className="rounded-lg border border-slate-200 bg-white p-6 text-slate-700"
          >
            Cargando candidaturas…
          </p>
        )}
        {loadError && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-800"
          >
            No se pudieron cargar las candidaturas: {loadError}
          </p>
        )}
        {!loading && !loadError && filteredRecords.length === 0 && (
          <p className="rounded-lg border border-slate-200 bg-white p-6 text-slate-700">
            No hay candidaturas que coincidan con los filtros.
          </p>
        )}
        {!loading && !loadError && filteredRecords.length > 0 && (
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="hidden grid-cols-[minmax(12rem,2fr)_minmax(10rem,1.3fr)_minmax(9rem,1fr)_minmax(10rem,1.2fr)] gap-4 border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600 md:grid">
              <span>Nombre</span>
              <span>Puesto</span>
              <span>Estado</span>
              <span>Etapa</span>
            </div>
            <ul className="divide-y divide-slate-100">
              {filteredRecords.map((record) => (
                <CandidateRow
                  key={record.id}
                  record={record}
                  searchString={searchString}
                />
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  );
}

function CandidateRow({
  record,
  searchString,
}: {
  record: CandidateRecord;
  searchString: string;
}) {
  const detailHref = `/candidates/${encodeURIComponent(record.id)}${searchString ? `?${searchString}` : ""}`;

  return (
    <li>
      <Link
        href={detailHref}
        className="grid gap-2 px-5 py-4 transition-colors hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-800 md:grid-cols-[minmax(12rem,2fr)_minmax(10rem,1.3fr)_minmax(9rem,1fr)_minmax(10rem,1.2fr)] md:items-center md:gap-4"
      >
        <span className="font-semibold text-slate-900">{record.full_name}</span>
        <span className="text-sm text-slate-700">{record.position}</span>
        <span className="text-sm text-slate-700">{statusLabels[record.status]}</span>
        <span className="text-sm text-slate-700">{stageLabels[record.stage]}</span>
      </Link>
    </li>
  );
}
