# 👨‍💻 Guía de Desarrollo — Talent Pipeline Tracker

> **Guía completa para desarrolladores que trabajen con este proyecto**

---

## 🎯 Visión General de la Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                      UI (Next.js App Router)                │
│  ┌────────────────┬──────────────────┬────────────────────┐  │
│  │ Listado (/)    │ Detalle (/[id])  │  Formularios (*)   │  │
│  └────────────────┴──────────────────┴────────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│           React Components (4 componentes)                   │
│  ├─ CandidateList    ├─ CandidateDetail                     │
│  ├─ CandidateForm    └─ NotesPanel                          │
├─────────────────────────────────────────────────────────────┤
│            Library Layer (Utilities & Hooks)                │
│  ├─ /lib/api.ts      (8 funciones CRUD)                     │
│  ├─ /lib/labels.ts   (traducción de dominio)                │
│  └─ /lib/errors.ts   (manejador de errores)                 │
├─────────────────────────────────────────────────────────────┤
│                    TypeScript Types                         │
│  └─ /types/tracker.ts (7 tipos base)                        │
├─────────────────────────────────────────────────────────────┤
│              API REST (Fetch + Async/Await)                 │
│  └─ https://playground.4geeks.com/tracker/api/v1            │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Estructura de Carpetas Explicada

### `/app` — Rutas y páginas (Next.js App Router)

```
app/
├── page.tsx                    # Listado de candidaturas (ruta: /)
├── candidates/
│   └── [id]/
│       └── page.tsx            # Detalle por ID (ruta: /candidates/[id])
└── layout.tsx                  # Layout global
```

**Responsabilidades:**
- Enrutar peticiones HTTP a componentes
- Pasar props desde URL parameters (`[id]`)
- Manejar loading states con `Suspense` (opcional)

### `/components` — Componentes React reutilizables

```
components/
├── CandidateList.tsx           # Tabla + filtros + búsqueda
├── CandidateDetail.tsx         # Vista detalle + controles
├── CandidateForm.tsx           # Formulario create/edit
└── NotesPanel.tsx              # Gestión de notas internas
```

**Patrón:** Cada componente es independiente, recibe props, maneja su propio estado local (`useState`, `useEffect`).

### `/lib` — Capas de utilidad

```
lib/
├── api.ts                      # Layer de acceso a datos
│   ├─ getCandidates()          # GET /records
│   ├─ getCandidateById()       # GET /records/:id
│   ├─ createCandidate()        # POST /records
│   ├─ updateCandidate()        # PUT /records/:id
│   ├─ updateCandidateStatus()  # PATCH /records/:id (status)
│   ├─ getNotes()               # GET /records/:id/notes
│   ├─ createNote()             # POST /records/:id/notes
│   └─ deleteNote()             # DELETE /records/:id/notes/:id
│
├── labels.ts                   # Mapeo de dominio
│   ├─ statusLabels            # Estado → Etiqueta Spanish
│   └─ stageLabels             # Etapa → Etiqueta Spanish
│
└── errors.ts                   # Manejo centralizado de errores
    ├─ handleError()            # Parsear y formatear errores
    └─ ErrorMessage (tipo)      # Estructura de error
```

**Principio:** Centralizar toda lógica de API aquí. Los componentes **solo** llamaran a estas funciones.

### `/types` — Tipos TypeScript

```
types/
└── tracker.ts                  # Definiciones de tipos
    ├─ Candidate               # Estructura principal
    ├─ Note                    # Nota interna
    ├─ CandidateStatus         # Union type: 'solicitude' | 'en_proceso' | ...
    ├─ CandidateStage          # Union type: 'contacto_inicial' | ...
    └─ ErrorMessage            # Respuesta de error de API
```

---

## 🔄 Flujo de Datos Típico

### Cargar listado de candidaturas

```typescript
// 1. Usuario navega a http://localhost:3000
// 2. Se renderiza app/page.tsx

// 3. Componente CandidateList se monta
useEffect(() => {
  // 4. Llama a getCandidates() desde lib/api.ts
  const data = await getCandidates();
  // 5. Actualiza estado local setState(data)
  // 6. Re-renderiza la tabla con datos
}, []);

// 7. Usuario ve candidaturas en tabla
```

### Buscar candidaturas

```typescript
// 1. Usuario escribe en campo de búsqueda
// 2. Se dispara onChange event
// 3. Se actualiza estado local: setSearchTerm(value)
// 4. useMemo() recalcula filtrados
// 5. Tabla se re-renderiza sin refetch de API (client-side)
```

### Actualizar estado de candidato

```typescript
// 1. Usuario hace clic en "Cambiar estado"
// 2. Abre dropdown, elige nuevo estado
// 3. Llama a updateCandidateStatus(id, newStatus)
// 4. Función en lib/api.ts hace PATCH /records/:id
// 5. API responde con candidato actualizado
// 6. setState(updatedCandidate) actualiza UI
// 7. Usuario ve cambio reflejado inmediatamente (sin recarga)
```

---

## 🛠️ Convenciones de Código

### Naming

```typescript
// ✅ BIEN
const [candidateList, setCandidateList] = useState<Candidate[]>([]);
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState<ErrorMessage | null>(null);

function handleFilterByStatus(status: CandidateStatus) {
  // ...
}

// ❌ EVITAR
const [data, setData] = useState([]);
const [loading, setLoading] = useState(false);
const handleChange = () => {};
```

### Type Safety

```typescript
// ✅ BIEN - Tipos explícitos
interface CandidateListProps {
  candidates: Candidate[];
  onSelectCandidate: (id: string) => void;
}

export function CandidateList({ candidates, onSelectCandidate }: CandidateListProps) {
  // ...
}

// ❌ EVITAR - Any type
function CandidateList(props: any) {
  // ...
}
```

### Async/Await

```typescript
// ✅ BIEN
useEffect(() => {
  const fetchData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getCandidates();
      setCandidates(data);
    } catch (err) {
      setError(handleError(err));
    } finally {
      setIsLoading(false);
    }
  };
  fetchData();
}, []);

// ❌ EVITAR - Promesas anidadas
useEffect(() => {
  getCandidates()
    .then(data => setCandidates(data))
    .catch(err => console.log(err));
}, []);
```

---

## 📡 Integración con API

### Patrón de Función API

```typescript
// En lib/api.ts
export async function getCandidates(): Promise<Candidate[]> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/records`
  );
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
  
  const data = await response.json();
  return data as Candidate[];
}
```

### Uso en Componentes

```typescript
// En components/CandidateList.tsx
export function CandidateList() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ErrorMessage | null>(null);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        const data = await getCandidates();
        setCandidates(data);
      } catch (err) {
        setError(handleError(err));
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  if (isLoading) return <div>Cargando...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <table>
      {candidates.map(c => (
        <tr key={c.id}>{/* ... */}</tr>
      ))}
    </table>
  );
}
```

---

## 🎨 Traducción de Dominio

### El Problema

La API devuelve valores en inglés (snake_case):
```json
{
  "id": "1",
  "status": "solicitude",
  "stage": "phone_interview"
}
```

Pero queremos mostrar en español en la UI.

### La Solución: lib/labels.ts

```typescript
export const statusLabels: Record<CandidateStatus, string> = {
  solicitude: "Solicitante",
  en_proceso: "En proceso",
  rechazado: "Rechazado",
  hired: "Contratado"
};

export const stageLabels: Record<CandidateStage, string> = {
  contacto_inicial: "Contacto inicial",
  phone_interview: "Entrevista telefónica",
  technical_test: "Prueba técnica",
  final_interview: "Entrevista final"
};

// En componentes:
<span>{statusLabels[candidate.status]}</span>
// Renderiza: "Solicitante" (nunca "solicitude")
```

---

## 🚨 Manejo de Errores

### Patrón Centralizado: lib/errors.ts

```typescript
export type ErrorMessage = {
  message: string;
  code?: string;
  field?: string;
};

export function handleError(error: unknown): ErrorMessage {
  if (error instanceof Error) {
    return {
      message: error.message,
      code: error.name
    };
  }

  return {
    message: "Ocurrió un error desconocido",
    code: "UNKNOWN_ERROR"
  };
}
```

### Uso en Componentes

```typescript
try {
  await updateCandidateStatus(id, newStatus);
} catch (err) {
  const error = handleError(err);
  setError(error);
  // Mostrar: "Ocurrió un error al actualizar el estado"
}
```

---

## 🔍 Testing Manual

### Checklist de desarrollo

Antes de hacer commit:

```bash
# 1. Verifica tipos
npm run typecheck
# Espera: 0 errores

# 2. Verifica linting
npm run lint
# Espera: 0 infracciones

# 3. Build
npm run build
# Espera: Exitoso en ~2s

# 4. Dev server
npm run dev
# Espera: "ready - started server on 0.0.0.0:3000"
```

### Testing en navegador

1. **Listado:** Abre http://localhost:3000
   - [ ] Se cargan datos de la API
   - [ ] Tabla muestra candidatos
   - [ ] Filtros funcionan sin recargas

2. **Búsqueda:** Busca por nombre/email
   - [ ] Resultados se filtran inmediatamente
   - [ ] Sin refetch de API
   - [ ] Campo se borra = todos los resultados vuelven

3. **Detalle:** Haz clic en un candidato
   - [ ] Se navega a /candidates/[id]
   - [ ] Se cargan datos del candidato
   - [ ] Se muestran 10 campos

4. **Cambiar estado:**
   - [ ] Dropdown muestra opciones
   - [ ] Selecciona nuevo estado
   - [ ] Se envía PATCH a API
   - [ ] UI actualiza sin recarga
   - [ ] Vuelve a listado → estado persiste

5. **Notas:**
   - [ ] Se cargan notas existentes
   - [ ] Puedo crear nota nueva
   - [ ] Puedo eliminar nota
   - [ ] Sin recargas de página

---

## 📚 Recursos Útiles

### Documentación interna

- `README.md` — Overview del proyecto
- `INSTALACION.md` — Guía paso a paso
- `SPECS.md` — Especificaciones técnicas
- `BRIEFING.md` — Requisitos de negocio

### Documentación externa

- [Next.js App Router](https://nextjs.org/docs/app)
- [React Hooks](https://react.dev/reference/react)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [API Docs](https://playground.4geeks.com/tracker/api/v1/docs)

---

## 🐛 Debugging

### Habilitar logs en desarrollo

```typescript
// En lib/api.ts
function debug(msg: string, data?: unknown) {
  if (process.env.NODE_ENV === 'development') {
    console.log(`[API] ${msg}`, data);
  }
}

export async function getCandidates() {
  debug('Fetching candidates...');
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/records`);
  const data = await response.json();
  debug('Candidates loaded', data);
  return data;
}
```

### Browser DevTools

```javascript
// En consola del navegador
// Ver próximas requests
// Revisar Network tab para payloads
// Revisar React DevTools para estado de componentes
```

---

## ✅ Checklist para PRs

Antes de hacer push:

- [ ] `npm run typecheck` sin errores
- [ ] `npm run lint` sin errores
- [ ] `npm run build` exitoso
- [ ] `npm run dev` levanta sin errores
- [ ] Funcionalidad testeada en navegador
- [ ] No hay console errors
- [ ] Tipos definidos para nuevas variables
- [ ] Funciones API documentadas (comentarios)
- [ ] Cambios en lib/labels.ts si se agregaron nuevos estados/etapas

---

## 🚀 Mejoras Futuras

Sugerencias para siguientes versiones:

- [ ] Paginación del listado (actualmente renderiza todos)
- [ ] Caché de candidatos con React Query o SWR
- [ ] Validación de formularios con Zod o Yup
- [ ] Dark mode con Tailwind
- [ ] Exportar candidatos a CSV
- [ ] Historial de cambios por candidato
- [ ] Tests unitarios con Vitest
- [ ] E2E tests con Playwright
- [ ] Autenticación (JWT)
- [ ] Roles y permisos (admin/recruiter)

---

**Última actualización:** 2026-11-30  
**Versión:** 1.0.0  
**Estado:** ✅ Producción
