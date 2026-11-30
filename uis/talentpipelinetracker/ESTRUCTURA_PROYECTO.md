# 📐 Estructura del Proyecto — Talent Pipeline Tracker

> **Guía visual y documental de la estructura del proyecto**

---

## 🌳 Árbol de Directorios

```
uis/talentpipelinetracker/
│
├── 📁 app/                              [Next.js App Router - Rutas]
│   ├── page.tsx                         Listado de candidaturas (/)
│   ├── layout.tsx                       Layout global
│   ├── 📁 candidates/
│   │   └── 📁 [id]/
│   │       └── page.tsx                 Detalle de candidatura (/candidates/[id])
│   └── globals.css                      Estilos globales
│
├── 📁 components/                       [Componentes React reutilizables]
│   ├── CandidateList.tsx                Tabla de candidatos + filtros + búsqueda
│   ├── CandidateDetail.tsx              Vista detalle + dropdown estado/etapa
│   ├── CandidateForm.tsx                Formulario create/edit candidato
│   └── NotesPanel.tsx                   Gestión de notas internas
│
├── 📁 lib/                              [Capas de utilidad]
│   ├── api.ts                           Acceso a datos (8 funciones CRUD)
│   ├── labels.ts                        Traducción: estado/etapa → español
│   └── errors.ts                        Manejo centralizado de errores
│
├── 📁 types/                            [Tipos TypeScript]
│   └── tracker.ts                       Tipos base del dominio
│
├── 📁 public/                           [Assets estáticos]
│   └── ...
│
├── 📁 .next/                            [Build output (ignorado en git)]
│   └── ...
│
├── 📁 node_modules/                     [Dependencias (ignorado en git)]
│   └── ...
│
├── 📄 .env.local                        [Variables de entorno - CREAR MANUALMENTE]
├── 📄 .gitignore                        Archivos a ignorar en git
├── 📄 package.json                      Dependencias y scripts
├── 📄 package-lock.json                 Lock file (actualizado por npm)
├── 📄 tsconfig.json                     Configuración TypeScript
├── 📄 next.config.ts                    Configuración Next.js
├── 📄 eslint.config.mjs                 Configuración ESLint
│
├── 📄 README.md                         Overview del proyecto
├── 📄 INSTALACION.md                    Guía de instalación paso a paso
├── 📄 DESARROLLO.md                     Guía para desarrolladores
├── 📄 PROYECTO_COMPLETADO.md            Resumen de completación
├── 📄 SPECS.md                          Especificaciones técnicas
├── 📄 PLAN.md                           Plan de implementación
├── 📄 BRIEFING.md                       Requisitos de negocio
├── 📄 Context.md                        Contexto: empresa y ubicación
├── 📄 TASKS.md                          Checklist de 30 tareas
└── 📄 ESTRUCTURA_PROYECTO.md            Este documento
```

---

## 🔄 Flujo de Datos — Mapa Mental

```
┌─ Usuario en navegador
│
├─ app/page.tsx (Listado)
│  │
│  ├─→ CandidateList.tsx
│  │   │
│  │   ├─ useState: [candidates, isLoading, error]
│  │   │
│  │   ├─ useEffect → getCandidates() [lib/api.ts]
│  │   │  │
│  │   │  └─ fetch GET /records
│  │   │     └─ API responde con Candidate[]
│  │   │
│  │   ├─ useState: [searchTerm, selectedStatus, selectedStage]
│  │   │
│  │   ├─ useMemo → Filtrado client-side
│  │   │  ├─ Por nombre/email
│  │   │  ├─ Por status
│  │   │  └─ Por stage
│  │   │
│  │   └─ Renderizar tabla HTML
│  │      └─ statusLabels[status] (traducción)
│  │
│  └─ Usuario hace clic en candidato
│     └─ Navigate to /candidates/[id]
│
├─ app/candidates/[id]/page.tsx (Detalle)
│  │
│  ├─→ CandidateDetail.tsx
│  │   │
│  │   ├─ useState: [candidate, isLoading, error]
│  │   │
│  │   ├─ useEffect → getCandidateById(id) [lib/api.ts]
│  │   │  └─ fetch GET /records/:id
│  │   │
│  │   ├─→ NotesPanel.tsx
│  │   │   ├─ useState: [notes]
│  │   │   ├─ useEffect → getNotes(id)
│  │   │   ├─ handleCreateNote() → createNote(id, text)
│  │   │   └─ handleDeleteNote(noteId) → deleteNote(id, noteId)
│  │   │
│  │   └─ Dropdown "Cambiar estado"
│  │      └─ handleStatusChange(newStatus)
│  │         └─ updateCandidateStatus(id, newStatus)
│  │            └─ PATCH /records/:id
│  │               └─ setState(updatedCandidate)
│  │
│  └─ Usuario hace clic "Volver"
│     └─ Navigate back to /
│
└─ Formularios (CandidateForm.tsx)
   ├─ useState: [formData, isSubmitting, error, success]
   ├─ handleSubmit()
   │  ├─ Validar campos requeridos
   │  ├─ createCandidate() o updateCandidate()
   │  ├─ setSuccess() / setError()
   │  └─ Redirect
   └─ renderizar form HTML
```

---

## 🏗️ Componentes React — Responsabilidades

### CandidateList (Listado)

**Props:** Ninguna (maneja su propio estado)

**Estado interno:**
- `candidates: Candidate[]` — Array de candidatos
- `isLoading: boolean` — Mientras se cargan datos
- `error: ErrorMessage | null` — Errores de API
- `searchTerm: string` — Texto de búsqueda
- `selectedStatus: CandidateStatus | null` — Filtro de estado
- `selectedStage: CandidateStage | null` — Filtro de etapa

**Efectos:**
- En mount: cargar candidatos desde `getCandidates()`
- Recalcular filtrados con `useMemo` cuando cambia searchTerm, estado o etapa

**Eventos:**
- Click en candidato → navigate a `/candidates/[id]`
- Cambio en campo de búsqueda → actualizar searchTerm
- Cambio en dropdown estado/etapa → actualizar filtros

**Renderiza:**
- Indicador de carga (si `isLoading`)
- Mensaje de error (si `error`)
- Tabla HTML con candidatos filtrados
- Traducción: `statusLabels[status]`, `stageLabels[stage]`

---

### CandidateDetail (Detalle)

**Props:**
- `id: string` — ID de candidato (desde URL params)

**Estado interno:**
- `candidate: Candidate | null` — Datos del candidato
- `isLoading: boolean` — Mientras se cargan datos
- `error: ErrorMessage | null` — Errores de API
- `isUpdating: boolean` — Mientras se actualiza estado/etapa

**Efectos:**
- En mount: cargar candidato desde `getCandidateById(id)`

**Hijos:**
- `NotesPanel` — Gestión de notas (pasa `id`)
- Dropdowns para estado/etapa con `handleStatusChange`, `handleStageChange`

**Eventos:**
- Cambio en dropdown estado → `updateCandidateStatus(id, newStatus)`
- Cambio en dropdown etapa → `updateCandidateStage(id, newStage)`

**Renderiza:**
- Indicador de carga
- Mensaje de error
- 10 campos del candidato
- Traducción de status/stage
- Botón "Volver" (navigate back)

---

### NotesPanel (Notas)

**Props:**
- `candidateId: string` — ID del candidato (para llamadas a API)

**Estado interno:**
- `notes: Note[]` — Array de notas
- `isLoading: boolean` — Mientras se cargan notas
- `error: ErrorMessage | null`
- `newNoteText: string` — Texto de nueva nota
- `isCreating: boolean` — Mientras se crea nota

**Efectos:**
- En mount: cargar notas desde `getNotes(candidateId)`

**Eventos:**
- Click "Crear nota" → `createNote(candidateId, newNoteText)`
  - Validar no esté vacío
  - Limpiar input
  - Re-cargar lista
- Click "Eliminar" en nota → `deleteNote(candidateId, noteId)`
  - Confirmar
  - Re-cargar lista

**Renderiza:**
- Lista de notas con fecha/autor
- Botón eliminar por nota
- Input para crear nota
- Botón crear

---

### CandidateForm (Formulario)

**Props:**
- `mode: 'create' | 'edit'` — Si es crear o editar
- `candidateId?: string` — Solo si mode='edit'
- `onSuccess: () => void` — Callback tras éxito

**Estado interno:**
- `formData: Partial<Candidate>` — Datos del formulario
- `isSubmitting: boolean` — Mientras se envía
- `error: ErrorMessage | null`
- `successMessage: string | null`

**Efectos:**
- Si mode='edit': cargar datos existentes `getCandidateById(candidateId)`

**Eventos:**
- Cambio en inputs → actualizar `formData`
- Submit del form:
  - Validar campos requeridos
  - `createCandidate(formData)` o `updateCandidate(candidateId, formData)`
  - Mostrar éxito/error
  - `onSuccess()` callback

**Renderiza:**
- Formulario con inputs para cada campo
- Validación visual (campos requeridos)
- Indicador de envío
- Mensaje de éxito/error
- Botones Guardar/Cancelar

---

## 🔌 API Layer — Funciones en lib/api.ts

```typescript
// 1. LECTURA
export async function getCandidates(): Promise<Candidate[]>
// GET /records
// Retorna array de candidatos

export async function getCandidateById(id: string): Promise<Candidate>
// GET /records/:id
// Retorna candidato específico

export async function getNotes(candidateId: string): Promise<Note[]>
// GET /records/:id/notes
// Retorna notas del candidato

// 2. CREACIÓN
export async function createCandidate(data: Partial<Candidate>): Promise<Candidate>
// POST /records
// Cuerpo: {name, email, phone, position, ...}
// Retorna candidato creado

export async function createNote(candidateId: string, text: string): Promise<Note>
// POST /records/:id/notes
// Cuerpo: {text}
// Retorna nota creada

// 3. ACTUALIZACIÓN
export async function updateCandidate(id: string, data: Partial<Candidate>): Promise<Candidate>
// PUT /records/:id
// Cuerpo: datos parciales a actualizar
// Retorna candidato actualizado

export async function updateCandidateStatus(id: string, status: CandidateStatus): Promise<Candidate>
// PATCH /records/:id
// Cuerpo: {status}
// Retorna candidato con status actualizado

export async function updateCandidateStage(id: string, stage: CandidateStage): Promise<Candidate>
// PATCH /records/:id
// Cuerpo: {stage}
// Retorna candidato con stage actualizado

// 4. ELIMINACIÓN
export async function deleteNote(candidateId: string, noteId: string): Promise<void>
// DELETE /records/:id/notes/:note_id
// No retorna nada (204 No Content)
```

---

## 🎨 Traducción de Dominio — lib/labels.ts

```typescript
// Estados de candidato
statusLabels: Record<CandidateStatus, string> = {
  solicitude: "Solicitante",
  en_proceso: "En proceso",
  rechazado: "Rechazado",
  hired: "Contratado",
  // ...
}

// Etapas del pipeline
stageLabels: Record<CandidateStage, string> = {
  contacto_inicial: "Contacto inicial",
  phone_interview: "Entrevista telefónica",
  technical_test: "Prueba técnica",
  final_interview: "Entrevista final",
  // ...
}

// Uso en componentes:
<span>{statusLabels[candidate.status]}</span>
// Siempre renderiza valores españoles
```

---

## 🚨 Manejo de Errores — lib/errors.ts

```typescript
export type ErrorMessage = {
  message: string;        // Mensaje legible en español
  code?: string;          // Código de error (NETWORK_ERROR, VALIDATION_ERROR, etc.)
  field?: string;         // Campo del formulario (si aplica)
}

export function handleError(error: unknown): ErrorMessage {
  // Convierte cualquier tipo de error a ErrorMessage
  // Usado en todos los catch blocks
}

// Uso:
try {
  await getCandidates();
} catch (err) {
  const error = handleError(err);
  setError(error);
  // Renderiza: error.message en UI
}
```

---

## 📦 Tipos TypeScript — types/tracker.ts

```typescript
// Candidato
export type Candidate = {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  linkedIn?: string;
  cvUrl?: string;
  yearsExperience: number;
  status: CandidateStatus;
  stage: CandidateStage;
  applicationDate: string; // ISO date
};

// Nota interna
export type Note = {
  id: string;
  text: string;
  createdAt: string;
  author?: string;
};

// Enums de dominio
export type CandidateStatus =
  | 'solicitude'
  | 'en_proceso'
  | 'rechazado'
  | 'hired';

export type CandidateStage =
  | 'contacto_inicial'
  | 'phone_interview'
  | 'technical_test'
  | 'final_interview';

// Respuesta de error
export type ErrorMessage = {
  message: string;
  code?: string;
  field?: string;
};
```

---

## 🔀 Flujo de Rutas (Next.js App Router)

```
URL                              Componente
─────────────────────────────────────────────────────
/                                app/page.tsx → CandidateList
/candidates/1                    app/candidates/[id]/page.tsx → CandidateDetail
/candidates/2                    (mismo, pero id=2)
/candidates/ABC123               (mismo, pero id=ABC123)
```

**Navegación interna:**
```typescript
// En CandidateList, al hacer clic en candidato:
useRouter().push(`/candidates/${candidate.id}`);

// En CandidateDetail, botón volver:
useRouter().back();
```

---

## 📊 Diagrama de Dependencias

```
app/page.tsx
  ├─→ CandidateList
  │   ├─→ lib/api.ts (getCandidates, updateCandidateStatus, ...)
  │   ├─→ types/tracker.ts (Candidate, CandidateStatus, ...)
  │   ├─→ lib/labels.ts (statusLabels, stageLabels)
  │   └─→ lib/errors.ts (handleError)
  │
app/candidates/[id]/page.tsx
  ├─→ CandidateDetail
  │   ├─→ NotesPanel
  │   │   ├─→ lib/api.ts (getNotes, createNote, deleteNote)
  │   │   ├─→ types/tracker.ts (Note, Candidate, ...)
  │   │   └─→ lib/errors.ts (handleError)
  │   │
  │   ├─→ lib/api.ts (getCandidateById, updateCandidateStatus, ...)
  │   ├─→ types/tracker.ts (Candidate, ...)
  │   ├─→ lib/labels.ts (statusLabels, stageLabels)
  │   └─→ lib/errors.ts (handleError)
  │
  └─→ CandidateForm (modal/overlay)
      ├─→ lib/api.ts (createCandidate, updateCandidate)
      ├─→ types/tracker.ts (Candidate, ...)
      └─→ lib/errors.ts (handleError)
```

---

## 🎯 Checklist de Desarrollo

Antes de agregar una nueva feature:

1. [ ] ¿Necesita nuevo tipo? → Agregar a `types/tracker.ts`
2. [ ] ¿Necesita nueva función API? → Agregar a `lib/api.ts`
3. [ ] ¿Necesita traducción? → Agregar a `lib/labels.ts`
4. [ ] ¿Es nuevo componente? → Crear en `components/`
5. [ ] ¿Tiene estado local? → Usar `useState`, `useEffect`
6. [ ] ¿Llama a API? → Usar función desde `lib/api.ts`
7. [ ] ¿Muestra errores? → Usar `lib/errors.ts`
8. [ ] ¿Tiene TypeScript? → Chequear con `npm run typecheck`
9. [ ] ¿Tiene ESLint? → Chequear con `npm run lint`

---

**Versión:** 1.0.0  
**Última actualización:** 2026-11-30  
**Estado:** ✅ Producción
