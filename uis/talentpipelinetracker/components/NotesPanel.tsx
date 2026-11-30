"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createNote, deleteNote, getNotes } from "@/lib/api";
import { errorMessage } from "@/lib/errors";
import type { CandidateNote } from "@/types/tracker";

export default function NotesPanel({ recordId }: { recordId: string }) {
  const [notes, setNotes] = useState<CandidateNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [content, setContent] = useState("");
  const [adding, setAdding] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    let active = true;

    async function loadNotes() {
      setLoading(true);
      setLoadError("");
      try {
        const result = await getNotes(recordId);
        if (active) {
          setNotes(result);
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

    void loadNotes();
    return () => {
      active = false;
    };
  }, [recordId]);

  async function addNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedContent = content.trim();
    if (!trimmedContent) {
      setFeedback({ type: "error", message: "Escribe el contenido de la nota." });
      return;
    }

    setAdding(true);
    setFeedback(null);
    try {
      await createNote(recordId, trimmedContent);
      setContent("");
      const updatedNotes = await getNotes(recordId);
      setNotes(updatedNotes);
      setFeedback({ type: "success", message: "La nota se añadió correctamente." });
    } catch (error) {
      setFeedback({ type: "error", message: errorMessage(error) });
    } finally {
      setAdding(false);
    }
  }

  async function removeNote(noteId: string) {
    setDeletingId(noteId);
    setFeedback(null);
    try {
      await deleteNote(recordId, noteId);
      setNotes((current) => current.filter((note) => note.id !== noteId));
      setFeedback({ type: "success", message: "La nota se eliminó correctamente." });
    } catch (error) {
      setFeedback({ type: "error", message: errorMessage(error) });
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section
      aria-labelledby="notes-heading"
      className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
    >
      <h2 id="notes-heading" className="text-lg font-semibold text-slate-900">
        Notas internas
      </h2>

      {loading && (
        <p role="status" className="mt-4 text-sm text-slate-600">
          Cargando notas…
        </p>
      )}
      {loadError && (
        <p role="alert" className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-800">
          No se pudieron cargar las notas: {loadError}
        </p>
      )}
      {!loading && !loadError && notes.length === 0 && (
        <p className="mt-4 text-sm text-slate-600">Todavía no hay notas.</p>
      )}
      {!loading && !loadError && notes.length > 0 && (
        <ul className="mt-4 divide-y divide-slate-100">
          {notes.map((note) => (
            <li key={note.id} className="flex items-start justify-between gap-4 py-3">
              <div>
                <p className="whitespace-pre-wrap text-sm text-slate-800">
                  {note.content}
                </p>
                <time
                  dateTime={note.created_at}
                  className="mt-1 block text-xs text-slate-500"
                >
                  {new Date(note.created_at).toLocaleString("es-CO")}
                </time>
              </div>
              <button
                type="button"
                onClick={() => void removeNote(note.id)}
                disabled={deletingId !== null}
                className="shrink-0 rounded px-2 py-1 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
              >
                {deletingId === note.id ? "Eliminando…" : "Eliminar"}
              </button>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={addNote} className="mt-5 border-t border-slate-200 pt-5">
        <label
          htmlFor="note-content"
          className="block text-sm font-medium text-slate-700"
        >
          Añadir nota interna
        </label>
        <textarea
          id="note-content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          required
          rows={3}
          className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
        />
        <button
          type="submit"
          disabled={adding}
          className="mt-3 rounded-md bg-emerald-800 px-4 py-2 font-semibold text-white hover:bg-emerald-900 disabled:cursor-wait disabled:opacity-60"
        >
          {adding ? "Añadiendo…" : "Añadir nota"}
        </button>
      </form>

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
  );
}
