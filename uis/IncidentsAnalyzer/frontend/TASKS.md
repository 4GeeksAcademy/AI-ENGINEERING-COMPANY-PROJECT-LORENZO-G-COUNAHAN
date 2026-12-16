# Tareas — Frontend (Fase 2)

**Incidents Analyzer UI — Brasaland Digital**

**Estado General:** [ ] No iniciado | [x] En progreso | [ ] Completado

---

## Hito 1: Arquitectura Base (Día 1-2)

### H1 — Crear proyecto React, carpetas y dependencias

- [ ] **T001** Crear proyecto React/Next.js (Next.js 13+ recomendado)
- [ ] **T002** Instalar Tailwind CSS (tailwindcss, postcss, autoprefixer)
- [ ] **T003** Instalar Jest + React Testing Library
- [ ] **T004** Instalar axios o fetch para HTTP (axios recomendado)
- [ ] **T005** Crear carpeta `components/` para componentes React
- [ ] **T006** Crear carpeta `hooks/` para custom hooks
- [ ] **T007** Crear carpeta `services/` para cliente API
- [ ] **T008** Crear carpeta `tests/` para test suite
- [ ] **T009** Crear carpeta `styles/` para Tailwind config (si necesario)

**Validación de Hito 1:**
- [ ] **T010** Verificar: `npm start` o `npm run dev` inicia sin errores
- [ ] **T011** Verificar: Proyecto compila sin warnings de dependencias

---

## Hito 2: Componentes Visuales (Día 2-3)

### H2.1 — Componente IncidentUploader

- [ ] **T012** Crear `components/IncidentUploader.jsx`
- [ ] **T013** Estado interno: `loading`, `error`, `fileName`
- [ ] **T014** Renderizar área de drag & drop (texto: "Arrastra tu fichero CSV aquí")
- [ ] **T015** Renderizar fallback: input file type="file" accept=".csv"
- [ ] **T016** Funcionalidad: Detectar drop events en área drag & drop
- [ ] **T017** Validar extensión: solo `.csv` (si otra: error "Solo se permiten ficheros CSV")
- [ ] **T018** Validar tamaño: ≤ 10 MB (si > 10 MB: error "Fichero demasiado grande")
- [ ] **T019** Si válido: disparar `onAnalysisStart(file)` y mostrar spinner
- [ ] **T020** Si inválido: llamar `onAnalysisError(mensaje)`
- [ ] **T021** Estilo Tailwind: responsive, colores claros, visual atractivo

**Validación de T012–T021:**
- [ ] **T022** Test: Componente se renderiza sin errores
- [ ] **T023** Test: Validación rechaza fichero .txt
- [ ] **T024** Test: Validación rechaza fichero > 10 MB
- [ ] **T025** Test: Muestra spinner durante carga

### H2.2 — Componente InvalidRecordsTable

- [ ] **T026** Crear `components/InvalidRecordsTable.jsx`
- [ ] **T027** Props: `{ invalidBreakdown: { missing_location_id: 1, ... } }`
- [ ] **T028** Renderizar tabla 2 columnas: "Tipo de Error" | "Cantidad"
- [ ] **T029** Solo mostrar filas donde cantidad > 0
- [ ] **T030** Traducción a español: 
  - missing_location_id → "ID de ubicación faltante"
  - invalid_category → "Categoría inválida"
  - empty_description → "Descripción vacía"
  - closed_no_score → "Caso cerrado sin puntuación"
- [ ] **T031** Estilo Tailwind: bordes, padding, números alineados a derecha

**Validación de T026–T031:**
- [ ] **T032** Test: Renderiza 4 filas (si todos > 0)
- [ ] **T033** Test: Oculta filas con cantidad = 0

### H2.3 — Componente CategoryBreakdown

- [ ] **T034** Crear `components/CategoryBreakdown.jsx`
- [ ] **T035** Props: `{ categories: [ { name: 'CUSTOMER_COMPLAINT', count: 29, percentage: 30.2 }, ... ] }`
- [ ] **T036** Renderizar tabla 3 columnas: "Categoría" | "Cantidad" | "Porcentaje"
- [ ] **T037** Orden fijo: CUSTOMER_COMPLAINT, EQUIPMENT, SUPPLY, FOOD_QUALITY, STAFF
- [ ] **T038** Números alineados a derecha
- [ ] **T039** Porcentaje con 1 decimal (ej. 30.2%)
- [ ] **T040** Estilo Tailwind: bordes, padding, legibilidad

**Validación de T034–T040:**
- [ ] **T041** Test: Renderiza exactamente 5 filas
- [ ] **T042** Test: Suma de porcentajes ≈ 100%

### H2.4 — Componente StatusBreakdown

- [ ] **T043** Crear `components/StatusBreakdown.jsx`
- [ ] **T044** Props: `{ statuses: [ { name: 'OPEN', count: 32, percentage: 33.3 }, ... ] }`
- [ ] **T045** Renderizar tabla 3 columnas: "Estado" | "Cantidad" | "Porcentaje"
- [ ] **T046** Orden: OPEN, CLOSED, DISCARDED
- [ ] **T047** Números alineados a derecha
- [ ] **T048** Porcentaje con 1 decimal
- [ ] **T049** Estilo Tailwind: coherente con CategoryBreakdown

**Validación de T043–T049:**
- [ ] **T050** Test: Renderiza exactamente 3 filas

### H2.5 — Componente SatisfactionIndex

- [ ] **T051** Crear `components/SatisfactionIndex.jsx`
- [ ] **T052** Props: `{ satisfaction: { total_closed: 50, scored_cases: 50, average_score: 3.46, distribution: { "1": 4, ... } } }`
- [ ] **T053** Renderizar texto: "Casos con puntuación: 50 de 50"
- [ ] **T054** Renderizar texto: "Puntuación promedio: 3.46 / 5.00"
- [ ] **T055** Renderizar tabla 3 columnas: "Puntuación" | "Descripción" | "Cantidad"
- [ ] **T056** 5 filas con labels:
  - 1 | Muy insatisfecho | 4
  - 2 | Insatisfecho | 6
  - 3 | Neutral | 12
  - 4 | Satisfecho | 19
  - 5 | Muy satisfecho | 9
- [ ] **T057** Números alineados a derecha
- [ ] **T058** Estilo Tailwind: coherente

**Validación de T051–T058:**
- [ ] **T059** Test: Renderiza texto de promedio
- [ ] **T060** Test: Renderiza tabla con 5 filas

### H2.6 — Componente ErrorMessage

- [ ] **T061** Crear `components/ErrorMessage.jsx`
- [ ] **T062** Props: `{ message: string, type: 'error' | 'warning' }`
- [ ] **T063** Si type='error': color rojo (bg-red-100, text-red-700)
- [ ] **T064** Si type='warning': color naranja (bg-yellow-100, text-yellow-700)
- [ ] **T065** Incluir botón X para descartar mensaje
- [ ] **T066** Callback: `onDismiss()` al hacer click en X
- [ ] **T067** Estilo Tailwind: visible, alerta clara

**Validación de T061–T067:**
- [ ] **T068** Test: Renderiza mensaje de error en rojo
- [ ] **T069** Test: Botón X dispara onDismiss

### H2.7 — Componente AnalysisResults

- [ ] **T070** Crear `components/AnalysisResults.jsx`
- [ ] **T071** Props: `{ data: AnalysisResponse, onNewAnalysis, onDownload }`
- [ ] **T072** Renderizar sección de resumen general (total, válidos, inválidos)
- [ ] **T073** Si `data.summary.invalid_records > 0`: renderizar InvalidRecordsTable
- [ ] **T074** Renderizar CategoryBreakdown con datos de `data.metrics.by_category`
- [ ] **T075** Renderizar StatusBreakdown con datos de `data.metrics.by_status`
- [ ] **T076** Si `data.metrics.by_status.CLOSED > 0`: renderizar SatisfactionIndex
- [ ] **T077** Botón "Nuevo Análisis": dispara `onNewAnalysis()`
- [ ] **T078** Botón "Descargar Resultados (CSV)": dispara `onDownload()`
- [ ] **T079** Estilo Tailwind: layout limpio, separadores entre secciones

**Validación de T070–T079:**
- [ ] **T080** Test: Renderiza resumen general
- [ ] **T081** Test: Renderiza tabla de categorías
- [ ] **T082** Test: Renderiza tabla de estados
- [ ] **T083** Test: Muestra tabla de inválidos si > 0
- [ ] **T084** Test: Renderiza índice de satisfacción si CLOSED > 0
- [ ] **T085** Test: Botón "Nuevo Análisis" llama callback

---

## Hito 3: Lógica de Integración HTTP (Día 3-4)

### H3.1 — Cliente API (services/api.js)

- [ ] **T086** Crear `services/api.js`
- [ ] **T087** Función `uploadAndAnalyze(file: File): Promise<AnalysisResponse>`
  - POST a `/api/incidents/analyze`
  - multipart/form-data con campo `file`
  - Retornar JSON de respuesta

- [ ] **T088** Función `downloadResults(): Promise<Blob>`
  - GET a `/api/incidents/results/export`
  - Retornar blob para descargar

- [ ] **T089** Manejo de errores:
  - HTTP 400: "Fichero inválido (formato, tamaño)"
  - HTTP 413: "Fichero demasiado grande (máximo 10 MB)"
  - HTTP 415: "Solo se permiten ficheros CSV"
  - HTTP 500: "Error en el servidor"

**Validación de T086–T089:**
- [ ] **T090** Test: uploadAndAnalyze envía POST correcto
- [ ] **T091** Test: downloadResults envía GET correcto
- [ ] **T092** Test: Manejo de errores HTTP devuelve mensajes descriptivos

### H3.2 — Custom Hook (hooks/useIncidentAnalyzer.js)

- [ ] **T093** Crear `hooks/useIncidentAnalyzer.js`
- [ ] **T094** Función `useIncidentAnalyzer()`
- [ ] **T095** Estado: `data` (resultado análisis), `loading` (bool), `error` (string)
- [ ] **T096** Función `handleUpload(file: File)`
  - Validar extensión: solo `.csv`
  - Validar tamaño: ≤ 10 MB
  - Setear loading = true
  - Llamar `uploadAndAnalyze(file)`
  - Setear data = respuesta
  - Capturar errores en error state

- [ ] **T097** Función `handleDownload()`
  - Llamar `downloadResults()`
  - Disparar descarga del navegador (URL.createObjectURL, <a> click)
  - Capturar errores en error state

- [ ] **T098** Función `reset()`
  - Limpiar data, error, loading

- [ ] **T099** Retornar objeto: `{ data, loading, error, handleUpload, handleDownload, reset }`

**Validación de T093–T099:**
- [ ] **T100** Test: Hook valida extensión .csv
- [ ] **T101** Test: Hook valida tamaño fichero
- [ ] **T102** Test: Hook llamauploadAndAnalyze si válido
- [ ] **T103** Test: Hook setea error si validación falla

---

## Hito 4: Página Principal (Día 4-5)

### H4.1 — Página incidents-analyzer

- [ ] **T104** Crear `pages/backoffice/incidents-analyzer.jsx` (o ruta según framework)
- [ ] **T105** Importar `useIncidentAnalyzer` hook
- [ ] **T106** Renderizar h1: "Análisis de Incidencias"
- [ ] **T107** Estado condicional:
  - Si no hay `data`: renderizar `<IncidentUploader>`
  - Si hay `data`: renderizar `<AnalysisResults>`

- [ ] **T108** Integración: pasar callbacks correctos a componentes
  - IncidentUploader: `onAnalysisStart={handleUpload}`
  - AnalysisResults: `onNewAnalysis={reset}`, `onDownload={handleDownload}`

- [ ] **T109** Mostrar `<ErrorMessage>` si `error` no es nulo
- [ ] **T110** Mostrar advertencia si `data.summary.invalid_records > 0`
- [ ] **T111** Estilo: container centrado, padding, Tailwind

**Validación de H4.1:**
- [ ] **T112** Test: Página navega a `/backoffice/incidents-analyzer`
- [ ] **T113** Test: Renderiza IncidentUploader inicialmente
- [ ] **T114** Test: Tras análisis exitoso, renderiza AnalysisResults
- [ ] **T115** Test: Botón "Nuevo Análisis" vuelve a IncidentUploader

### H4.2 — Integración en navegación

- [ ] **T116** Añadir enlace en menú principal del backoffice
- [ ] **T117** Ruta: `/backoffice/incidents-analyzer`
- [ ] **T118** Label: "Análisis de Incidencias"

---

## Hito 5: Testing (Día 5-6)

### H5.1 — Test suite de componentes

- [ ] **T119** Crear `tests/IncidentUploader.test.jsx`
  - T120: Componente se renderiza
  - T121: Acepta drag & drop de .csv
  - T122: Rechaza .txt con error
  - T123: Rechaza fichero > 10 MB con error
  - T124: Muestra spinner durante carga

- [ ] **T125** Crear `tests/AnalysisResults.test.jsx`
  - T126: Renderiza resumen general (100 registros)
  - T127: Renderiza tabla de categorías (5 filas)
  - T128: Renderiza tabla de estados (3 filas)
  - T129: Muestra tabla de inválidos si > 0
  - T130: Renderiza índice de satisfacción si CLOSED > 0
  - T131: Botón "Nuevo Análisis" llama callback

### H5.2 — Test suite de servicios

- [ ] **T132** Crear `tests/api.test.js`
  - T133: uploadAndAnalyze envía POST a /api/incidents/analyze
  - T134: downloadResults envía GET a /api/incidents/results/export
  - T135: Manejo de errores HTTP 400, 413, 415

- [ ] **T136** Crear `tests/useIncidentAnalyzer.test.js`
  - T137: Hook valida extensión .csv
  - T138: Hook valida tamaño fichero
  - T139: Hook llamauploadAndAnalyze si válido
  - T140: Hook setea error si validación falla

### H5.3 — Test suite de página

- [ ] **T141** Crear `tests/incidents-analyzer.test.jsx`
  - T142: Página renderiza IncidentUploader inicialmente
  - T143: Tras análisis exitoso, renderiza AnalysisResults
  - T144: "Nuevo Análisis" vuelve a IncidentUploader
  - T145: Botón "Descargar" llamadownloadResults
  - T146: Muestra advertencia si invalid_records > 0

**Validación de Hito 5:**
- [ ] **T147** Verificar: `npm test` → 15+ tests PASSED
- [ ] **T148** Verificar: Coverage ≥ 70%

---

## Hito 6: Estilo y Responsividad (Día 6-7)

### H6.1 — Tailwind CSS

- [ ] **T149** Aplicar clases Tailwind a todos los componentes
- [ ] **T150** Colores: azul para acciones (blue-600), rojo para errores (red-700), naranja para warnings (yellow-600)
- [ ] **T151** Typography: h1 (text-3xl), h2 (text-2xl), body (text-base), small (text-sm)
- [ ] **T152** Spacing: margen/padding consistente (múltiplos de 4px)
- [ ] **T153** Tablas: bordes gris (border-gray-300), padding 12px, alineación derecha para números

### H6.2 — Responsividad

- [ ] **T154** Mobile (320–640px): 
  - IncidentUploader: apilado verticalmente
  - Tablas: scrollables horizontalmente
  - Buttons: ancho completo

- [ ] **T155** Tablet (641–1024px):
  - Layout optimizado para 2 columnas si aplica
  - Tablas: con breakpoint

- [ ] **T156** Desktop (1025px+):
  - Layout normal, contenido centrado
  - Tablas: ancho completo

**Validación de H6.2:**
- [ ] **T157** Test responsive: Chrome DevTools mobile emulation
- [ ] **T158** Test responsive: Tablet emulation
- [ ] **T159** Test responsive: Desktop

### H6.3 — Accesibilidad

- [ ] **T160** Buttons: `aria-label` descriptivos ("Cargar fichero", "Descargar", etc.)
- [ ] **T161** Tablas: encabezados `<th>` con `scope="col"`, semántica HTML correcta
- [ ] **T162** Input file: label `<label>` asociado con `htmlFor`
- [ ] **T163** Indicadores de carga: `role="status"`, `aria-busy` si aplica
- [ ] **T164** Contraste: mínimo WCAG AA (4.5:1 para texto pequeño)
- [ ] **T165** Foco: anillo azul `ring-blue-500` en botones interactivos

**Validación de H6.3:**
- [ ] **T166** Lighthouse Accessibility ≥ 85
- [ ] **T167** Test manual: Navegación con teclado (Tab, Enter)

### H6.4 — Localización

- [ ] **T168** Todos los textos en español (menús, botones, etiquetas, errores)
- [ ] **T169** Validar caracteres especiales: tildas, ñ, acentos
- [ ] **T170** Formato de números: usar `.` para decimales (3.46), no comas

---

## Hito 7: Validación Final (Día 7)

### H7.1 — Validar exactitud de datos

- [ ] **T171** Cargar incidents-brasaland.csv contra frontend
- [ ] **T172** Verificar: 96 válidos, 4 inválidos mostrados correctamente
- [ ] **T173** Verificar: 29 CUSTOMER_COMPLAINT, 17 EQUIPMENT, 22 SUPPLY, 19 FOOD_QUALITY, 9 STAFF
- [ ] **T174** Verificar: 32 OPEN, 50 CLOSED, 14 DISCARDED
- [ ] **T175** Verificar: satisfacción 3.46, distribución [4, 6, 12, 19, 9]

### H7.2 — Validar integración end-to-end

- [ ] **T176** Backend funciona (endpoints disponibles)
- [ ] **T177** Frontend comunica con backend sin CORS issues
- [ ] **T178** Descarga de CSV funciona correctamente
- [ ] **T179** Flujo completo: upload → análisis → resultados → download

### H7.3 — Documentación mínima

- [ ] **T180** Comentarios en hooks críticos (useIncidentAnalyzer)
- [ ] **T181** Docstrings en componentes principales

### H7.4 — Build final

- [ ] **T182** Ejecutar: `npm run build` → sin errores
- [ ] **T183** Build termina en < 2 minutos
- [ ] **T184** Build output es < 500 KB (gzip)

**Validación de Hito 7:**
- [ ] **T185** Todos los tests pasan: `npm test` → PASSED
- [ ] **T186** Datos mostrados coinciden exactamente con Context.md
- [ ] **T187** Interfaz es intuitiva y responsiva

---

## Resumen de Tareas

**Total de tareas:** 187  
**Por Hito:**
- Hito 1: 11 tareas
- Hito 2: 75 tareas
- Hito 3: 18 tareas
- Hito 4: 15 tareas
- Hito 5: 32 tareas
- Hito 6: 22 tareas
- Hito 7: 14 tareas

**Estado inicial:** Todas [ ] (pendientes)
