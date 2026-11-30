# TASKS — Talent Pipeline Tracker

Listado verificable de trabajo según [SPECS.md](./SPECS.md) y [PLAN.md](./PLAN.md). Marca una tarea como completada solo cuando se cumpla su verificación. Este documento no añade funcionalidades al alcance.

## Preparación

- T001[X] Confirmar que Node.js y npm están disponibles. **Verificación:** se pueden consultar sus versiones desde la terminal.
- T002[X] Inicializar Next.js con TypeScript, App Router, Tailwind y ESLint en `uis/talentpipelinetracker/`, conservando los documentos existentes. **Verificación:** la aplicación se inicializa en esa carpeta y los documentos siguen presentes.
- T003[X] Crear `.env.local` con `NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1`. **Verificación:** la variable está definida en la raíz de la aplicación.
- T004[X] Instalar dependencias y arrancar el servidor de desarrollo. **Verificación:** `npm install` termina correctamente y `npm run dev` inicia la aplicación.

## Estructura e integración

- T005[X] Organizar rutas, componentes, tipos y acceso a datos con App Router y carpetas claras (`components`, `types`, `lib` o `services`; `hooks` si aplica). **Verificación:** cada responsabilidad está en su área y las rutas requeridas existen.
- T006[X] Definir tipos TypeScript según el contrato de la API para candidaturas, notas y respuestas. **Verificación:** los tipos incluyen los campos documentados y contemplan URLs anulables; el código los utiliza.
- T007[X] Implementar acceso asíncrono a la API usando la URL de entorno, `async/await` y manejo explícito de errores. **Verificación:** las peticiones usan `NEXT_PUBLIC_API_URL` y un error de API se comunica en la interfaz.
- T008[X] Implementar las operaciones requeridas: `GET /records`, `GET /records/:id`, `PATCH /records/:id`, `GET /records/:id/notes`, `POST /records/:id/notes`, `DELETE /records/:id/notes/:note_id`, `POST /records` y `PUT /records/:id`. **Verificación:** cada operación se invoca desde la vista o formulario correspondiente.

## Listado

- T009[X] Crear `/` y obtener las candidaturas desde `GET /records`, manejando la respuesta paginada (`data`, `page`, `limit`, `total`). **Verificación:** el listado presenta las candidaturas recibidas.
- T010[X] Mostrar nombre completo, puesto, estado y etapa en cada candidatura. **Verificación:** los cuatro datos aparecen en cada elemento del listado.
- T011[X] Traducir los estados y etapas a las etiquetas legibles definidas en `SPECS.md`. **Verificación:** no se muestran valores crudos de API en el listado, filtros, controles ni detalle.
- T012[X] Implementar filtros de estado y etapa mediante parámetros de consulta y `useSearchParams`. **Verificación:** seleccionar un filtro actualiza los resultados y la URL sin recarga completa.
- T013[X] Implementar búsqueda por nombre o email sin recargar la página. **Verificación:** ambos criterios reducen los resultados visibles.
- T014[X] Mostrar estados visibles de carga, éxito y error al obtener el listado. **Verificación:** se pueden observar los tres estados, incluido un error cuando falla la petición.

## Detalle y notas

- T015[X] Crear `/candidates/[id]` y obtener el registro correcto mediante `GET /records/:id`. **Verificación:** abrir distintos IDs muestra los datos de la candidatura correspondiente.
- T016[X] Mostrar nombre, email, teléfono, puesto, LinkedIn, enlace al CV, años de experiencia, estado, etapa y fecha de aplicación. **Verificación:** cada campo aparece en el detalle.
- T017[X] Permitir actualizar estado y etapa mediante `PATCH /records/:id`. **Verificación:** cada control envía el valor seleccionado y la interfaz refleja el cambio sin recarga completa.
- T018[X] Obtener las notas de `GET /records/:id/notes` y mostrarlas solo en el detalle. **Verificación:** las notas aparecen en el detalle y no en el listado.
- T019[X] Permitir añadir notas con `POST /records/:id/notes` y eliminarlas con `DELETE /records/:id/notes/:note_id`. **Verificación:** las operaciones actualizan la lista de notas visible sin recarga completa.
- T020[X] Comunicar carga, éxito y error en la obtención y gestión de notas. **Verificación:** cada estado se muestra al cargar, completar o fallar una operación.

## Registro y edición

- T021[X] Crear el formulario de registro conectado a `POST /records`. **Verificación:** el envío crea una candidatura y la interfaz refleja el resultado sin recarga completa.
- T022[X] Incluir en registro los campos requeridos por la API: `full_name`, `email`, `phone`, `position` y `experience_years`; admitir `linkedin_url` y `cv_url` según el contrato. **Verificación:** se validan los campos requeridos antes del envío.
- T023[X] Crear el formulario de edición conectado a `PUT /records/:id`. **Verificación:** se pueden corregir datos y el detalle refleja los cambios sin recarga completa.
- T024[X] Validar en edición los campos requeridos por la API y mostrar feedback de éxito o error tras el envío. **Verificación:** los campos requeridos inválidos impiden el envío y los resultados de la operación se comunican.
- T025[X] Mostrar estados visibles de carga, éxito y error para registro y edición. **Verificación:** se muestran durante y después de envíos exitosos y fallidos.

## Navegación, estado y aceptación final

- T026[X] Usar navegación del App Router entre listado y detalle, conservando el contexto de filtros y búsqueda al volver al listado. **Verificación:** navegar al detalle y regresar no pierde los criterios activos.
- T027[X] Mantener el estado junto a los componentes o vistas que lo utilizan y evitar *prop drilling*. **Verificación:** no se pasan datos o acciones a través de componentes intermedios que no los usan; no hay estado global ni librerías externas de gestión de estado.
- T028[X] Comprobar que todas las operaciones asíncronas muestran carga, éxito y error, sin fallos silenciosos. **Verificación:** los estados se pueden observar en lecturas, cambios de estado/etapa, notas, registro y edición.
- T029[X] Comprobar que la interfaz refleja Brasaland y el proceso de Asistente de Dirección en Medellín. **Verificación:** el contexto de empresa, People & Talent y el puesto está representado sin sustituir los nombres de campos de la API.
- T030[X] Revisar los criterios funcionales y de evaluación de `BRIEFING.md`, `Context.md` y `SPECS.md` antes de dar el hito por terminado. **Verificación:** todos los puntos aplicables de este listado están marcados como completados.

## Fuera de alcance

- No modificar la API mock ni añadir autenticación, permisos, funcionalidades, campos o flujos que no estén especificados.
