"use client";

import { useState, type FormEvent } from "react";
import { createRecord, replaceRecord } from "@/lib/api";
import { errorMessage } from "@/lib/errors";
import type { CandidateFormValues, CandidateRecord } from "@/types/tracker";

type CandidateFormProps = {
  candidate?: CandidateRecord;
  onSaved: (candidate: CandidateRecord) => void;
  onCancel?: () => void;
};

export default function CandidateForm({
  candidate,
  onSaved,
  onCancel,
}: CandidateFormProps) {
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const experienceYears = Number(formData.get("experience_years"));

    if (!Number.isFinite(experienceYears) || experienceYears < 0) {
      setFeedback({
        type: "error",
        message: "Los años de experiencia deben ser un número igual o mayor que cero.",
      });
      return;
    }

    const values: CandidateFormValues = {
      full_name: String(formData.get("full_name")).trim(),
      email: String(formData.get("email")).trim(),
      phone: String(formData.get("phone")).trim(),
      position: String(formData.get("position")).trim(),
      linkedin_url: String(formData.get("linkedin_url")).trim() || null,
      cv_url: String(formData.get("cv_url")).trim() || null,
      experience_years: experienceYears,
    };

    setSaving(true);
    setFeedback(null);
    try {
      const saved = candidate
        ? await replaceRecord(candidate.id, values)
        : await createRecord(values);
      setFeedback({
        type: "success",
        message: candidate
          ? "Los datos de la candidatura se actualizaron."
          : "La candidatura se registró correctamente.",
      });
      onSaved(saved);
    } catch (error) {
      setFeedback({ type: "error", message: errorMessage(error) });
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20";

  return (
    <form
      onSubmit={submitForm}
      className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
    >
      <h2 className="mb-4 text-lg font-semibold text-slate-900">
        {candidate ? "Editar candidatura" : "Registrar candidatura"}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">
          Nombre completo
          <input
            className={inputClass}
            name="full_name"
            autoComplete="name"
            defaultValue={candidate?.full_name ?? ""}
            required
          />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Email
          <input
            className={inputClass}
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={candidate?.email ?? ""}
            required
          />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Teléfono
          <input
            className={inputClass}
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={candidate?.phone ?? ""}
            required
          />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Puesto
          <input
            className={inputClass}
            name="position"
            defaultValue={candidate?.position ?? "Asistente de Dirección"}
            required
          />
        </label>
        <label className="text-sm font-medium text-slate-700">
          LinkedIn
          <input
            className={inputClass}
            name="linkedin_url"
            type="url"
            defaultValue={candidate?.linkedin_url ?? ""}
          />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Enlace al CV
          <input
            className={inputClass}
            name="cv_url"
            type="url"
            defaultValue={candidate?.cv_url ?? ""}
          />
        </label>
        <label className="text-sm font-medium text-slate-700 sm:col-span-2">
          Años de experiencia
          <input
            className={inputClass}
            name="experience_years"
            type="number"
            min="0"
            step="any"
            defaultValue={candidate?.experience_years ?? ""}
            required
          />
        </label>
      </div>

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

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded-md bg-emerald-800 px-4 py-2 font-semibold text-white hover:bg-emerald-900 disabled:cursor-wait disabled:opacity-60"
        >
          {saving ? "Guardando…" : candidate ? "Guardar cambios" : "Registrar"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
