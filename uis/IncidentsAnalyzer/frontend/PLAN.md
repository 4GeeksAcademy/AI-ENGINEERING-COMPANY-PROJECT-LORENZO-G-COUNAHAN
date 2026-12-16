# Plan de Implementación — Frontend (Fase 2)

**Incidents Analyzer UI — Brasaland Digital**

---

## 📋 Resumen Ejecutivo

Fase 2 Frontend: Crear una página web integrada en el backoffice que permita usuarios del departamento de Operaciones cargar CSV de incidencias, visualizar análisis y descargar resultados.

**Requisitos Base:**
- Página integrada en `/backoffice/incidents-analyzer`
- 5 componentes React reutilizables
- Drag & drop + validación cliente
- Visualización de 5 métricas exactas
- Consumo de endpoints API backend
- Exactitud de datos según Context.md

---

## 🎯 Objetivos

| Objetivo | Criterio de Éxito |
|----------|-------------------|
| Página incidents-analyzer accesible | Ruta `/backoffice/incidents-analyzer` funciona |
| Carga de fichero (Drag & Drop) | Usuario suelta/selecciona CSV, valida .csv y <10MB |
| Validación cliente inmediata | Error en rojo si formato incorrecto o tamaño > 10MB |
| POST a /api/incidents/analyze | Envía CSV, spinner durante carga, recibe JSON |
| Visualización de resultados | Muestra 5 tablas: resumen, inválidos (si aplica), categoría, estado, satisfacción |
| Comunicación de errores | Muestra mensajes descriptivos en español |
| Descarga CSV | GET /api/incidents/results/export, descarga fichero |
| Responsive design | Funciona en desktop, tablet, móvil (3+ breakpoints) |
| Accesibilidad mínima | WCAG AA, aria-labels, tablas semánticas |
| Testing | 8+ test cases funcionales y visuales |

---

## 📦 Hitos y Fases

### Hito 1: Arquitectura Base (Día 1-2)
**Objetivo:** Proyecto React, carpetas, dependencias.

**Tareas:**
1. [ ] Crear proyecto React/Next.js
   - Framework: React 18+ con Next.js 13+ (recomendado) o Create React App
   - Build tool: Vite (si CRA) o Next.js built-in
   - Styling: Tailwind CSS (instalado en proyecto)
   - Testing: Jest + React Testing Library

2. [ ] Crear estructura de carpetas
   ```
   frontend/
   ├── pages/backoffice/incidents-analyzer.jsx
   ├── components/
   │   ├── IncidentUploader.jsx
   │   ├── AnalysisResults.jsx
   │   ├── InvalidRecordsTable.jsx
   │   ├── CategoryBreakdown.jsx
   │   ├── StatusBreakdown.jsx
   │   ├── SatisfactionIndex.jsx
   │   └── ErrorMessage.jsx
   ├── hooks/
   │   └── useIncidentAnalyzer.js
   ├── services/
   │   └── api.js
   ├── styles/ (opcional si no Tailwind)
   ├── tests/
   └── package.json
   ```

3. [ ] Instalar dependencias
   - `react`, `react-dom` (si CRA)
   - `next` (si Next.js)
   - `tailwindcss`, `postcss`, `autoprefixer`
   - `axios` o `fetch` (para HTTP)
   - `jest`, `@testing-library/react`

**Validación:**
- `npm start` o `npm run dev` inicia sin errores
- Proyecto compila sin warnings de dependencias

---

### Hito 2: Componentes Visuales (Día 2-3)
**Objetivo:** 7 componentes React, estatales, sin lógica HTTP aún.

**Tareas:**

#### 2.1 IncidentUploader Component
- **Props:** `{ onAnalysisStart, onAnalysisError }`
- **Estado interno:** `loading`, `error`, `fileName`
- **Funcionalidad:**
  1. Área de drag & drop (visualización clara: "Arrastra tu fichero CSV aquí")
  2. Fallback: input file type="file" accept=".csv"
  3. Validación cliente:
     - Solo `.csv` (si otra extensión: error "Solo se permiten ficheros CSV")
     - Tamaño ≤ 10 MB (si > 10 MB: error "Fichero demasiado grande")
  4. Si válido: dispara `onAnalysisStart()` y muestra spinner
  5. Si inválido: llama `onAnalysisError(mensaje)`
- **Estilo:** Responsive, Tailwind, claridad visual

#### 2.2 AnalysisResults Component
- **Props:** `{ data: AnalysisResponse, onNewAnalysis }`
- **Funcionalidad:**
  1. Renderiza **por orden**:
     - Resumen general (IncidentUploader → oculto)
     - Tabla de inválidos (si invalid_records > 0)
     - Tabla de categorías
     - Tabla de estados
     - Índice de satisfacción (si CLOSED > 0)
  2. Botón "Nuevo Análisis" (vuelve a mostrar IncidentUploader)
  3. Botón "Descargar Resultados (CSV)" (GET /api/incidents/results/export)

#### 2.3 InvalidRecordsTable Component
- **Props:** `{ invalidBreakdown: object }`
  ```javascript
  {
    missing_location_id: 1,
    invalid_category: 1,
    empty_description: 1,
    closed_no_score: 1
  }
  ```
- **Renderiza:** Tabla 2 columnas (Tipo de Error | Cantidad)
  - Solo mostrar filas donde cantidad > 0
  - Traducción a español de códigos

#### 2.4 CategoryBreakdown Component
- **Props:** `{ categories: array }`
  ```javascript
  [
    { name: 'CUSTOMER_COMPLAINT', count: 29, percentage: 30.2 },
    // ... (5 categorías)
  ]
  ```
- **Renderiza:** Tabla 3 columnas (Categoría | Cantidad | Porcentaje)
  - Orden fijo: CUSTOMER_COMPLAINT, EQUIPMENT, SUPPLY, FOOD_QUALITY, STAFF
  - Números alineados a derecha
  - Porcentaje con 1 decimal

#### 2.5 StatusBreakdown Component
- **Props:** `{ statuses: array }`
  ```javascript
  [
    { name: 'OPEN', count: 32, percentage: 33.3 },
    { name: 'CLOSED', count: 50, percentage: 52.1 },
    { name: 'DISCARDED', count: 14, percentage: 14.6 }
  ]
  ```
- **Renderiza:** Tabla 3 columnas (Estado | Cantidad | Porcentaje)
  - Orden: OPEN, CLOSED, DISCARDED
  - Números alineados a derecha

#### 2.6 SatisfactionIndex Component
- **Props:** `{ satisfaction: object }`
  ```javascript
  {
    total_closed: 50,
    scored_cases: 50,
    average_score: 3.46,
    distribution: { "1": 4, "2": 6, "3": 12, "4": 19, "5": 9 }
  }
  ```
- **Renderiza:**
  1. Texto: "Casos con puntuación: 50 de 50"
  2. Texto: "Puntuación promedio: 3.46 / 5.00"
  3. Tabla 3 columnas (Puntuación | Descripción | Cantidad)
     - Row 1: 1 | Muy insatisfecho | 4
     - Row 2: 2 | Insatisfecho | 6
     - Row 3: 3 | Neutral | 12
     - Row 4: 4 | Satisfecho | 19
     - Row 5: 5 | Muy satisfecho | 9

#### 2.7 ErrorMessage Component
- **Props:** `{ message: string, type: 'error' | 'warning' }`
- **Renderiza:** Mensaje en color (rojo si error, naranja si warning)
- **Funcionalidad:** Descartar mensaje (botón X)

**Validación:**
- `npm run build` sin errores
- Storybook o componentes testean aisladamente

---

### Hito 3: Lógica de Integración HTTP (Día 3-4)
**Objetivo:** Custom hook `useIncidentAnalyzer` y cliente API.

**Tareas:**

#### 3.1 services/api.js
```javascript
// Cliente HTTP reutilizable
export async function uploadAndAnalyze(file: File): Promise<AnalysisResponse> {
  // POST /api/incidents/analyze
  // Multipart form-data
  // Return: JSON response
}

export async function downloadResults(): Promise<Blob> {
  // GET /api/incidents/results/export
  // Return: CSV blob para descargar
}
```

#### 3.2 hooks/useIncidentAnalyzer.js
```javascript
export function useIncidentAnalyzer() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleUpload(file: File) {
    // Validación cliente: .csv, <10MB
    if (!file.name.endsWith('.csv')) {
      setError('Solo se permiten ficheros CSV');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('Fichero demasiado grande (máximo 10 MB)');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await uploadAndAnalyze(file);
      setData(response);
    } catch (err) {
      setError(err.message || 'Error al procesar el fichero');
    } finally {
      setLoading(false);
    }
  }

  async function handleDownload() {
    try {
      const blob = await downloadResults();
      // Trigger browser download
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'incidents_analysis_results.csv';
      a.click();
    } catch (err) {
      setError('Error al descargar resultados');
    }
  }

  return { data, loading, error, handleUpload, handleDownload, reset: () => setData(null) };
}
```

**Validación:**
- Hook importable, funciona en componentes
- Logs de HTTP requests (opcional: network tab)

---

### Hito 4: Página Principal (Día 4-5)
**Objetivo:** Integrar componentes en página `/backoffice/incidents-analyzer`.

**Tareas:**

#### 4.1 pages/backoffice/incidents-analyzer.jsx
```javascript
export default function IncidentsAnalyzer() {
  const { data, loading, error, handleUpload, handleDownload, reset } = useIncidentAnalyzer();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Análisis de Incidencias</h1>
      
      {/* Mostrar error global si existe */}
      {error && <ErrorMessage message={error} type="error" />}
      
      {/* Sección 1: Carga (visible si no hay datos) */}
      {!data ? (
        <IncidentUploader
          onAnalysisStart={handleUpload}
          onAnalysisError={(msg) => setError(msg)}
          loading={loading}
        />
      ) : (
        <>
          {/* Sección 2: Resultados */}
          <AnalysisResults
            data={data}
            onNewAnalysis={reset}
            onDownload={handleDownload}
          />
          
          {/* Advertencia si hay inválidos */}
          {data.summary.invalid_records > 0 && (
            <ErrorMessage
              message={`Se encontraron ${data.summary.invalid_records} registros inválidos (ver detalles abajo)`}
              type="warning"
            />
          )}
        </>
      )}
    </div>
  );
}
```

#### 4.2 Integración en navegación del backoffice
- Añadir enlace en menú principal del backoffice
- Ruta: `/backoffice/incidents-analyzer`
- Nombre: "Análisis de Incidencias"

**Validación:**
- Página navega correctamente
- Componentes se renderizan sin errores

---

### Hito 5: Testing (Día 5-6)
**Objetivo:** 8+ test cases validan UX y exactitud.

**Tareas:**

#### 5.1 tests/IncidentUploader.test.jsx
1. [ ] Componente se renderiza
2. [ ] Acepta drag & drop de fichero .csv
3. [ ] Rechaza fichero .txt con error
4. [ ] Rechaza fichero > 10 MB con error
5. [ ] Muestra spinner durante carga

#### 5.2 tests/AnalysisResults.test.jsx
1. [ ] Renderiza resumen general (100 registros)
2. [ ] Renderiza tabla de categorías (5 filas)
3. [ ] Renderiza tabla de estados (3 filas)
4. [ ] Muestra tabla de inválidos si > 0
5. [ ] Renderiza índice de satisfacción si CLOSED > 0
6. [ ] Botón "Nuevo Análisis" llama callback

#### 5.3 tests/api.test.js
1. [ ] uploadAndAnalyze envía POST a /api/incidents/analyze
2. [ ] downloadResults envía GET a /api/incidents/results/export
3. [ ] Manejo de errores HTTP 400, 413, 415

#### 5.4 tests/useIncidentAnalyzer.test.js
1. [ ] Hook valida extensión .csv
2. [ ] Hook valida tamaño fichero
3. [ ] Hook llamauploadAndAnalyze si válido
4. [ ] Hook setea error si validación falla

#### 5.5 tests/incidents-analyzer.test.jsx
1. [ ] Página renderiza IncidentUploader inicialmente
2. [ ] Tras análisis exitoso, renderiza AnalysisResults
3. [ ] "Nuevo Análisis" vuelve a IncidentUploader
4. [ ] Botón "Descargar" llamadownloadResults
5. [ ] Muestra advertencia si invalid_records > 0

**Validación:**
- `npm test` → 8+ tests PASSED
- Coverage ≥ 70%

---

### Hito 6: Estilo y Responsividad (Día 6-7)
**Objetivo:** Interfaz pulida, responsive, accesible.

**Tareas:**

1. [ ] **Tailwind CSS:** Aplicar clases a todos los componentes
   - Colores: azul para acciones, rojo para errores, naranja para warnings
   - Typography: h1 (3xl), h2 (2xl), body (base), small (sm)
   - Spacing: margen/padding consistente (8px grid)
   - Tablas: bordes, padding, alineación

2. [ ] **Responsive Breakpoints**
   - Mobile: 320–640px (IncidentUploader apilado, tablas scrollables)
   - Tablet: 641–1024px (2 columnas si aplica)
   - Desktop: 1025px+ (layout normal)

3. [ ] **Accesibilidad**
   - [ ] Buttons: `aria-label` descriptivos
   - [ ] Tablas: encabezados `<th>`, semántica correcta
   - [ ] Input file: label asociado
   - [ ] Indicadores de carga: aria-busy, role="status"
   - [ ] Contraste: mínimo WCAG AA
   - [ ] Foco: ring-blue-500 en botones

4. [ ] **Localización**
   - Todos los textos en español
   - Validar caracteres especiales (tildas, ñ)
   - Formato de números: separador decimal con coma (opcional, según contexto)

**Validación:**
- Proyecto se ve bien en 3+ dispositivos (dev tools emulation)
- Lighthouse Accessibility ≥ 85

---

### Hito 7: Validación Final (Día 7)
**Objetivo:** Exactitud de datos, integración, go-live.

**Tareas:**

1. [ ] Validar exactitud de datos mostrados
   - Cargar incidents-brasaland.csv
   - Verificar: 96 válidos, 4 inválidos
   - Verificar: 29 CUSTOMER_COMPLAINT, 17 EQUIPMENT, etc.
   - Verificar: satisfacción 3.46, distribución [4, 6, 12, 19, 9]

2. [ ] Integración end-to-end
   - Backend funciona (endpoints disponibles)
   - Frontend comunica con backend sin CORS issues
   - Descarga de CSV funciona

3. [ ] Documentación mínima
   - Comentarios en hooks críticos
   - Docstrings en componentes principales

4. [ ] Deploy local
   - `npm run build` sin errores
   - Buildea en < 2 minutos

**Validación:**
- Todos los tests pasan
- Interfaz muestra datos exactos
- Descarga CSV funciona
- Sin errores en consola

---

## 🗂️ Estructura Final

```
frontend/
├── pages/
│   └── backoffice/
│       └── incidents-analyzer.jsx     ← Página principal
├── components/
│   ├── IncidentUploader.jsx           ← Drag & drop (RF-2)
│   ├── AnalysisResults.jsx            ← Visualización (RF-3)
│   ├── InvalidRecordsTable.jsx        ← Tabla inválidos
│   ├── CategoryBreakdown.jsx          ← Tabla categorías
│   ├── StatusBreakdown.jsx            ← Tabla estados
│   ├── SatisfactionIndex.jsx          ← Índice satisfacción
│   └── ErrorMessage.jsx               ← Comunicación errores (RF-5)
├── hooks/
│   └── useIncidentAnalyzer.js         ← Lógica de análisis
├── services/
│   └── api.js                         ← Cliente HTTP (RF-1, RF-4)
├── styles/
│   └── globals.css                    ← (opcional, estilos globales)
├── tests/
│   ├── IncidentUploader.test.jsx
│   ├── AnalysisResults.test.jsx
│   ├── api.test.js
│   ├── useIncidentAnalyzer.test.js
│   └── incidents-analyzer.test.jsx
├── package.json
├── SPECS.md                           ← Especificaciones técnicas
├── PLAN.md                            ← Este archivo
└── README.md                          ← (opcional, instrucciones locales)
```

---

## ✅ Checklist de Requisitos

### RFC (Requirements From Context.md)
- [ ] 5 categorías exactas: CUSTOMER_COMPLAINT, EQUIPMENT, SUPPLY, FOOD_QUALITY, STAFF
- [ ] 3 estados exactos: OPEN, CLOSED, DISCARDED
- [ ] Satisfacción exacta: 3.46, distribución [4, 6, 12, 19, 9]
- [ ] 4 inválidos detectados y mostrados
- [ ] Desglose de inválidos: 1 location_id, 1 category, 1 description, 1 closed_no_score

### RFB (Requirements From BRIEFING.md)
- [ ] Página integrada en `/backoffice/incidents-analyzer`
- [ ] Componente de carga (RF-2: drag & drop + selector)
- [ ] Visualización de resultados (RF-3: 5 tablas + índice)
- [ ] Botón de descarga CSV (RF-4)
- [ ] Comunicación de errores (RF-5: mensajes en español)
- [ ] Registros inválidos comunicados al usuario

### RFS (Requirements From SPECS.md)
- [ ] 1 página + 7 componentes (IncidentUploader, AnalysisResults, 5 tablas, ErrorMessage)
- [ ] Drag & drop + validación cliente (.csv, <10MB)
- [ ] Spinner durante carga
- [ ] Tablas: categoria | cantidad | porcentaje
- [ ] Satisfacción: 1-5 escala, distribución individual
- [ ] Responsive design (3+ breakpoints)
- [ ] Accesibilidad WCAG AA (aria-labels, tablas semánticas)
- [ ] Español (todos los textos)
- [ ] 8+ test cases

---

## 🚀 Próximos Pasos (Post-Frontend)

Una vez completado el frontend:
1. Integración end-to-end (frontend + backend + script Fase 1)
2. PR con screenshots de UI + análisis cargado
3. Demo en reunión de stakeholders (Nicolás Park, Felipe Guerrero)

---

_Plan de Implementación — Brasaland Digital | AI Engineering Track_
