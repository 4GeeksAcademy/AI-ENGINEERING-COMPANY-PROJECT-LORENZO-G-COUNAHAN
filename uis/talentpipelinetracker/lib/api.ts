import type {
  CandidateFormValues,
  CandidateNote,
  CandidatePatch,
  CandidateRecord,
  RecordsPage,
} from "@/types/tracker";

function apiUrl(path: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) {
    throw new Error("Falta configurar NEXT_PUBLIC_API_URL.");
  }
  return `${baseUrl.replace(/\/$/, "")}${path}`;
}

async function requestJson<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(apiUrl(path), {
    ...init,
    headers,
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await response.text();
    let message = `La API respondió con el estado ${response.status}.`;

    if (body) {
      try {
        const parsed: unknown = JSON.parse(body);
        if (
          typeof parsed === "object" &&
          parsed !== null &&
          "detail" in parsed &&
          typeof parsed.detail === "string"
        ) {
          message = parsed.detail;
        } else {
          message = body;
        }
      } catch {
        message = body;
      }
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export async function getAllRecords(): Promise<CandidateRecord[]> {
  const pageSize = 100;
  let page = 1;
  let total = Number.POSITIVE_INFINITY;
  const records: CandidateRecord[] = [];

  while (records.length < total) {
    const result = await requestJson<RecordsPage>(
      `/records?page=${page}&limit=${pageSize}`,
    );
    records.push(...result.data);
    total = result.total;

    if (result.data.length === 0 && records.length < total) {
      throw new Error(
        "La API devolvió una página vacía antes de completar el listado.",
      );
    }
    page += 1;
  }

  return records;
}

export function getRecord(id: string): Promise<CandidateRecord> {
  return requestJson<CandidateRecord>(`/records/${encodeURIComponent(id)}`);
}

export function patchRecord(
  id: string,
  patch: CandidatePatch,
): Promise<CandidateRecord> {
  return requestJson<CandidateRecord>(`/records/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
  });
}

export function getNotes(id: string): Promise<CandidateNote[]> {
  return requestJson<CandidateNote[]>(
    `/records/${encodeURIComponent(id)}/notes`,
  );
}

export function createNote(id: string, content: string): Promise<unknown> {
  return requestJson(`/records/${encodeURIComponent(id)}/notes`, {
    method: "POST",
    body: JSON.stringify({ content }),
  });
}

export function deleteNote(id: string, noteId: string): Promise<void> {
  return requestJson<void>(
    `/records/${encodeURIComponent(id)}/notes/${encodeURIComponent(noteId)}`,
    { method: "DELETE" },
  );
}

export function createRecord(
  values: CandidateFormValues,
): Promise<CandidateRecord> {
  return requestJson<CandidateRecord>("/records", {
    method: "POST",
    body: JSON.stringify(values),
  });
}

export function replaceRecord(
  id: string,
  values: CandidateFormValues,
): Promise<CandidateRecord> {
  return requestJson<CandidateRecord>(`/records/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(values),
  });
}
