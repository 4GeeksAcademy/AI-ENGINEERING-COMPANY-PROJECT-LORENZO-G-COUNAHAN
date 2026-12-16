# Tareas — Frontend (Fase 2)

**Incidents Analyzer UI — Brasaland Digital**

**Estado General:** [ ] No iniciado | [x] En progreso | [ ] Completado

---

## Arquitectura y Dependencias

- [x] **T001** Crear proyecto React/Next.js (Next.js 13+ recomendado)
- [x] **T002** Instalar Tailwind CSS (tailwindcss, postcss, autoprefixer)
- [x] **T003** Instalar Jest + React Testing Library
- [x] **T004** Instalar axios o fetch para HTTP (axios recomendado)
- [x] **T005** Crear carpeta `components/` para componentes React
- [x] **T006** Crear carpeta `hooks/` para custom hooks
- [x] **T007** Crear carpeta `services/` para cliente API
- [x] **T008** Crear carpeta `tests/` para test suite
- [x] **T009** Crear carpeta `styles/` para Tailwind config (si necesario)

- [ ] **T010** Verificar: `npm start` o `npm run dev` inicia sin errores
- [ ] **T011** Verificar: Proyecto compila sin warnings de dependencias

---

## Componente IncidentUploader

- [x] **T012** Crear `components/IncidentUploader.jsx`
- [x] **T013** Estado interno: `loading`, `error`, `fileName`
- [x] **T014** Renderizar área de drag & drop (texto: "Arrastra tu fichero CSV aquí")
- [x] **T015** Renderizar fallback: input file type="file" accept=".csv"
- [x] **T016** Funcionalidad: Detectar drop events en área drag & drop
- [x] **T017** Validar extensión: solo `.csv` (si otra: error "Solo se permiten ficheros CSV")
- [x] **T018** Validar tamaño: ≤ 10 MB (si > 10 MB: error "Fichero demasiado grande")
- [x] **T019** Si válido: disparar `onAnalysisStart(file)` y mostrar spinner
- [x] **T020** Si inválido: llamar `onAnalysisError(mensaje)`
- [x] **T021** Estilo Tailwind: responsive, colores claros, visual atractivo

- [ ] **T022** Test: Componente se renderiza sin errores
- [ ] **T023** Test: Validación rechaza fichero .txt
- [ ] **T024** Test: Validación rechaza fichero > 10 MB
- [ ] **T025** Test: Muestra spinner durante carga

---

## Componente InvalidRecordsTable

- [x] **T026** Crear `components/InvalidRecordsTable.jsx`
- [x] **T027** Props: `{ invalidBreakdown: { missing_location_id: 1, ... } }`
- [x] **T028** Renderizar tabla 2 columnas: "Tipo de Error" | "Cantidad"
- [x] **T029** Solo mostrar filas donde cantidad > 0
- [x] **T030** Traducción a español:
  - missing_location_id → "ID de ubicación faltante"
  - invalid_category → "Categoría inválida"
  - empty_description → "Descripción vacía"
  - closed_no_score → "Caso cerrado sin puntuación"
- [x] **T031** Estilo Tailwind: bordes, padding, números alineados a derecha

- [ ] **T032** Test: Renderiza 4 filas (si todos > 0)
- [ ] **T033** Test: Oculta filas con cantidad = 0

---

## Componente CategoryBreakdown

- [x] **T034** Crear `components/CategoryBreakdown.jsx`
- [x] **T035** Props: `{ categories: [ { name: 'CUSTOMER_COMPLAINT', count: 29, percentage: 30.2 }, ... ] }`
- [x] **T036** Renderizar tabla 3 columnas: "Categoría" | "Cantidad" | "Porcentaje"
- [x] **T037** Orden fijo: CUSTOMER_COMPLAINT, EQUIPMENT, SUPPLY, FOOD_QUALITY, STAFF
- [x] **T038** Números alineados a derecha
- [x] **T039** Porcentaje con 1 decimal (ej. 30.2%)
- [x] **T040** Estilo Tailwind: bordes, padding, legibilidad

- [ ] **T041** Test: Renderiza exactamente 5 filas
- [ ] **T042** Test: Suma de porcentajes ≈ 100%

---

## Componente StatusBreakdown

- [x] **T043** Crear `components/StatusBreakdown.jsx`
- [x] **T044** Props: `{ statuses: [ { name: 'OPEN', count: 32, percentage: 33.3 }, ... ] }`
- [x] **T045** Renderizar tabla 3 columnas: "Estado" | "Cantidad" | "Porcentaje"
- [x] **T046** Orden: OPEN, CLOSED, DISCARDED
- [x] **T047** Números alineados a derecha
- [x] **T048** Porcentaje con 1 decimal
- [x] **T049** Estilo Tailwind: coherente con CategoryBreakdown

- [ ] **T050** Test: Renderiza exactamente 3 filas

---

## Componente SatisfactionIndex

- [x] **T051** Crear `components/SatisfactionIndex.jsx`
- [x] **T052** Props: `{ satisfaction: { total_closed: 50, scored_cases: 50, average_score: 3.46, distribution: { "1": 4, ... } } }`
- [x] **T053** Renderizar texto: "Casos con puntuación: 50 de 50"
- [x] **T054** Renderizar texto: "Puntuación promedio: 3.46 / 5.00"
- [x] **T055** Renderizar tabla 3 columnas: "Puntuación" | "Descripción" | "Cantidad"
- [x] **T056** 5 filas con labels:
  - 1 | Muy insatisfecho | 4
  - 2 | Insatisfecho | 6
  - 3 | Neutral | 12
  - 4 | Satisfecho | 19
  - 5 | Muy satisfecho | 9
- [x] **T057** Números alineados a derecha
- [x] **T058** Estilo Tailwind: coherente

- [ ] **T059** Test: Renderiza texto de promedio
- [ ] **T060** Test: Renderiza tabla con 5 filas

---

## Componente ErrorMessage

- [x] **T061** Crear `components/ErrorMessage.jsx`
- [x] **T062** Props: `{ message: string, type: 'error' | 'warning' }`
- [x] **T063** Si type='error': color rojo (bg-red-100, text-red-700)
- [x] **T064** Si type='warning': color naranja (bg-yellow-100, text-yellow-700)
- [x] **T065** Incluir botón X para descartar mensaje
- [x] **T066** Callback: `onDismiss()` al hacer click en X
- [x] **T067** Estilo Tailwind: visible, alerta clara

- [ ] **T068** Test: Renderiza mensaje de error en rojo
- [ ] **T069** Test: Botón X dispara onDismiss

---

## Componente AnalysisResults

- [x] **T070** Crear `components/AnalysisResults.jsx`
- [x] **T071** Props: `{ data: AnalysisResponse, onNewAnalysis, onDownload }`
- [x] **T072** Renderizar sección de resumen general (total, válidos, inválidos)
- [x] **T073** Si `data.summary.invalid_records > 0`: renderizar InvalidRecordsTable
- [x] **T074** Renderizar CategoryBreakdown con datos de `data.metrics.by_category`
- [x] **T075** Renderizar StatusBreakdown con datos de `data.metrics.by_status`
- [x] **T076** Si `data.metrics.by_status.CLOSED > 0`: renderizar SatisfactionIndex
- [x] **T077** Botón "Nuevo Análisis": dispara `onNewAnalysis()`
- [x] **T078** Botón "Descargar Resultados (CSV)": dispara `onDownload()`
- [x] **T079** Estilo Tailwind: layout limpio, separadores entre secciones

- [ ] **T080** Test: Renderiza resumen general
- [ ] **T081** Test: Renderiza tabla de categorías
- [ ] **T082** Test: Renderiza tabla de estados
- [ ] **T083** Test: Muestra tabla de inválidos si > 0
- [ ] **T084** Test: Renderiza índice de satisfacción si CLOSED > 0
- [ ] **T085** Test: Botón "Nuevo Análisis" llama callback

---

## Cliente API

- [x] **T086** Crear `services/api.js`
- [x] **T087** Función `uploadAndAnalyze(file: File): Promise<AnalysisResponse>`
  - POST a `/api/incidents/analyze`
  - multipart/form-data con campo `file`
  - Retornar JSON de respuesta

- [x] **T088** Función `downloadResults(): Promise<Blob>`
  - GET a `/api/incidents/results/export`
  - Retornar blob para descargar

- [x] **T089** Manejo de errores:
  - HTTP 400: "Fichero inválido (formato, tamaño)"
  - HTTP 413: "Fichero demasiado grande (máximo 10 MB)"
  - HTTP 415: "Solo se permiten ficheros CSV"
  - HTTP 500: "Error en el servidor"

- [ ] **T090** Test: uploadAndAnalyze envía POST correcto
- [ ] **T091** Test: downloadResults envía GET correcto
- [ ] **T092** Test: Manejo de errores HTTP devuelve mensajes descriptivos

---

## Custom Hook useIncidentAnalyzer

- [x] **T093** Crear `hooks/useIncidentAnalyzer.js`
- [x] **T094** Función `useIncidentAnalyzer()`
- [x] **T095** Estado: `data` (resultado análisis), `loading` (bool), `error` (string)
- [x] **T096** Función `handleUpload(file: File)`
  - Validar extensión: solo `.csv`
  - Validar tamaño: ≤ 10 MB
  - Setear loading = true
  - Llamar `uploadAndAnalyze(file)`
  - Setear data = respuesta
  - Capturar errores en error state

- [x] **T097** Función `handleDownload()`
  - Llamar `downloadResults()`
  - Disparar descarga del navegador (URL.createObjectURL, <a> click)
  - Capturar errores en error state

- [x] **T098** Función `reset()`
  - Limpiar data, error, loading

- [x] **T099** Retornar objeto: `{ data, loading, error, handleUpload, handleDownload, reset }`

- [ ] **T100** Test: Hook valida extensión .csv
- [ ] **T101** Test: Hook valida tamaño fichero
- [ ] **T102** Test: Hook llamauploadAndAnalyze si válido
- [ ] **T103** Test: Hook setea error si validación falla

---

## Página incidents-analyzer

- [x] **T104** Crear `pages/backoffice/incidents-analyzer.jsx` (o ruta según framework)
- [x] **T105** Importar `useIncidentAnalyzer` hook
- [x] **T106** Renderizar h1: "Análisis de Incidencias"
- [x] **T107** Estado condicional:
  - Si no hay `data`: renderizar `<IncidentUploader>`
  - Si hay `data`: renderizar `<AnalysisResults>`

- [x] **T108** Integración: pasar callbacks correctos a componentes
  - IncidentUploader: `onAnalysisStart={handleUpload}`
  - AnalysisResults: `onNewAnalysis={reset}`, `onDownload={handleDownload}`

- [x] **T109** Mostrar `<ErrorMessage>` si `error` no es nulo
- [x] **T110** Mostrar advertencia si `data.summary.invalid_records > 0`
- [x] **T111** Estilo: container centrado, padding, Tailwind

- [ ] **T112** Test: Página navega a `/backoffice/incidents-analyzer`
- [ ] **T113** Test: Renderiza IncidentUploader inicialmente
- [ ] **T114** Test: Tras análisis exitoso, renderiza AnalysisResults
- [ ] **T115** Test: Botón "Nuevo Análisis" vuelve a IncidentUploader

---

## Integración en Navegación

- [ ] **T116** Añadir enlace en menú principal del backoffice
- [ ] **T117** Ruta: `/backoffice/incidents-analyzer`
- [ ] **T118** Label: "Análisis de Incidencias"

---

## Tests — Componentes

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

---

## Tests — Servicios

- [ ] **T132** Crear `tests/api.test.js`
  - T133: uploadAndAnalyze envía POST a /api/incidents/analyze
  - T134: downloadResults envía GET a /api/incidents/results/export
  - T135: Manejo de errores HTTP 400, 413, 415

- [ ] **T136** Crear `tests/useIncidentAnalyzer.test.js`
  - T137: Hook valida extensión .csv
  - T138: Hook valida tamaño fichero
  - T139: Hook llamauploadAndAnalyze si válido
  - T140: Hook setea error si validación falla

---

## Tests — Página

- [ ] **T141** Crear `tests/incidents-analyzer.test.jsx`
  - T142: Página renderiza IncidentUploader inicialmente
  - T143: Tras análisis exitoso, renderiza AnalysisResults
  - T144: "Nuevo Análisis" vuelve a IncidentUploader
  - T145: Botón "Descargar" llamadownloadResults
  - T146: Muestra advertencia si invalid_records > 0

- [ ] **T147** Verificar: `npm test` → 15+ tests PASSED
- [ ] **T148** Verificar: Coverage ≥ 70%

---

## Estilo y Tailwind CSS

- [x] **T149** Aplicar clases Tailwind a todos los componentes
- [x] **T150** Colores: azul para acciones (blue-600), rojo para errores (red-700), naranja para warnings (yellow-600)
- [x] **T151** Typography: h1 (text-3xl), h2 (text-2xl), body (text-base), small (text-sm)
- [x] **T152** Spacing: margen/padding consistente (múltiplos de 4px)
- [x] **T153** Tablas: bordes gris (border-gray-300), padding 12px, alineación derecha para números

---

## Responsividad

- [x] **T154** Mobile (320–640px):
  - IncidentUploader: apilado verticalmente
  - Tablas: scrollables horizontalmente
  - Buttons: ancho completo

- [x] **T155** Tablet (641–1024px):
  - Layout optimizado para 2 columnas si aplica
  - Tablas: con breakpoint

- [x] **T156** Desktop (1025px+):
  - Layout normal, contenido centrado
  - Tablas: ancho completo

- [ ] **T157** Test responsive: Chrome DevTools mobile emulation
- [ ] **T158** Test responsive: Tablet emulation
- [ ] **T159** Test responsive: Desktop

---

## Accesibilidad

- [x] **T160** Buttons: `aria-label` descriptivos ("Cargar fichero", "Descargar", etc.)
- [x] **T161** Tablas: encabezados `<th>` con `scope="col"`, semántica HTML correcta
- [x] **T162** Input file: label `<label>` asociado con `htmlFor`
- [x] **T163** Indicadores de carga: `role="status"`, `aria-busy` si aplica
- [x] **T164** Contraste: mínimo WCAG AA (4.5:1 para texto pequeño)
- [x] **T165** Foco: anillo azul `ring-blue-500` en botones interactivos

- [ ] **T166** Lighthouse Accessibility ≥ 85
- [ ] **T167** Test manual: Navegación con teclado (Tab, Enter)

---

## Localización

- [x] **T168** Todos los textos en español (menús, botones, etiquetas, errores)
- [x] **T169** Validar caracteres especiales: tildas, ñ, acentos
- [x] **T170** Formato de números: usar `.` para decimales (3.46), no comas

---

## Validación Final

- [ ] **T171** Cargar incidents-brasaland.csv contra frontend
- [ ] **T172** Verificar: 96 válidos, 4 inválidos mostrados correctamente
- [ ] **T173** Verificar: 29 CUSTOMER_COMPLAINT, 17 EQUIPMENT, 22 SUPPLY, 19 FOOD_QUALITY, 9 STAFF
- [ ] **T174** Verificar: 32 OPEN, 50 CLOSED, 14 DISCARDED
- [ ] **T175** Verificar: satisfacción 3.46, distribución [4, 6, 12, 19, 9]

- [ ] **T176** Backend funciona (endpoints disponibles)
- [ ] **T177** Frontend comunica con backend sin CORS issues
- [ ] **T178** Descarga de CSV funciona correctamente
- [ ] **T179** Flujo completo: upload → análisis → resultados → download

- [ ] **T180** Comentarios en hooks críticos (useIncidentAnalyzer)
- [ ] **T181** Docstrings en componentes principales

- [ ] **T182** Ejecutar: `npm run build` → sin errores
- [ ] **T183** Build termina en < 2 minutos
- [ ] **T184** Build output es < 500 KB (gzip)

- [ ] **T185** Todos los tests pasan: `npm test` → PASSED
- [ ] **T186** Datos mostrados coinciden exactamente con Context.md
- [ ] **T187** Interfaz es intuitiva y responsiva

---

## Resumen

**Total de tareas:** 187

**Estado:** [ ] Pendiente | [x] En progreso | [ ] Completado
