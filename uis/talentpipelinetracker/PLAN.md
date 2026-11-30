# PLAN — Brasaland · Talent Pipeline Tracker

Este plan describe cómo levantar e implementar el proyecto definido en [SPECS.md](./SPECS.md). No añade funcionalidades al alcance del briefing ni del contexto.

## 1. Preparación del proyecto

1. Trabajar en la carpeta existente `uis/talentpipelinetracker/`. El contexto menciona también `uis/talent-pipeline-tracker/`; no crear una segunda carpeta ni mover los documentos existentes.
2. Inicializar Next.js con TypeScript, App Router, Tailwind y ESLint:

   ```bash
   cd uis/talentpipelinetracker
   npx create-next-app@latest . --typescript --app --tailwind --eslint
   ```

   Conservar `BRIEFING.md`, `Context.md`, `SPECS.md` y este `PLAN.md` durante la inicialización.
3. Crear `.env.local` en la raíz de la aplicación:

   ```env
   NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1
   ```

4. Instalar dependencias y arrancar el entorno de desarrollo:

   ```bash
   npm install
   npm run dev
   ```

5. Consultar la documentación del backend para confirmar los campos, tipos, valores y campos requeridos de las estructuras antes de implementar formularios o llamadas. No inferir campos que no estén documentados.

## 2. Organización e integración con la API

1. Organizar las rutas con el App Router: `/` para el listado y `/candidates/[id]` para el detalle.
2. Separar componentes, tipos y acceso a datos en una estructura clara, usando `/components`, `/types` y `/lib` o `/services`; añadir `/hooks` solo si hace falta.
3. Definir tipos TypeScript para las estructuras de candidaturas y notas de acuerdo con la documentación de la API.
4. Centralizar la construcción de peticiones con la URL base de `NEXT_PUBLIC_API_URL`. Gestionar las llamadas de forma asíncrona con `async/await` y comunicar errores al usuario.
5. Implementar únicamente las operaciones requeridas:

   | Necesidad | Operación |
   | --- | --- |
   | Obtener listado | `GET /records` |
   | Obtener detalle | `GET /records/:id` |
   | Actualizar estado o etapa | `PATCH /records/:id` |
   | Obtener notas | `GET /records/:id/notes` |
   | Añadir nota | `POST /records/:id/notes` |
   | Eliminar nota | `DELETE /records/:id/notes/:note_id` |
   | Registrar candidatura | `POST /records` |
   | Editar candidatura | `PUT /records/:id` |

## 3. Implementación por vistas

### Listado (`/`)

1. Obtener y mostrar todas las candidaturas desde `GET /records`.
2. Mostrar nombre completo, puesto, estado y etapa.
3. Implementar filtros de estado y etapa con parámetros de consulta y `useSearchParams`, sin recarga completa de página.
4. Implementar búsqueda por nombre o email sin recarga completa de página.
5. Al abrir el detalle y volver al listado, conservar el contexto de filtros/búsqueda existente.
6. Mostrar carga, contenido obtenido o error de la petición.

### Detalle (`/candidates/[id]`)

1. Obtener la candidatura correspondiente al ID con `GET /records/:id`.
2. Mostrar nombre, email, teléfono, puesto, LinkedIn, enlace al CV, años de experiencia, estado, etapa y fecha de aplicación.
3. Permitir actualizar estado y etapa con `PATCH /records/:id`.
4. Obtener y mostrar las notas con `GET /records/:id/notes`; permitir añadir y eliminar notas con los endpoints indicados.
5. Mostrar las notas internas únicamente en esta vista.
6. Mostrar estados de carga, éxito y error para cada operación asíncrona.

### Registro y edición

1. Proporcionar el formulario de registro conectado a `POST /records` y el formulario de edición conectado a `PUT /records/:id`.
2. Incluir los campos requeridos definidos por la documentación de la API y validar dichos campos antes de enviar.
3. Tras cada envío, mostrar feedback de éxito o error y reflejar los cambios en la interfaz sin recargar la página completa.
4. Comunicar también carga y error durante las operaciones de envío.

## 4. Estado de interfaz y prevención de prop drilling

- Mantener cada estado en el componente o vista que lo consume; por ejemplo, los filtros y resultados en el listado, y los datos y notas en el detalle.
- Usar hooks de React para el estado local. No introducir Redux, Zustand, Jotai ni otra librería externa de gestión de estado.
- Pasar por props solo los datos o acciones que un componente hijo necesite directamente; evitar encadenar props a través de componentes que no las usan.
- Si un estado no necesita compartirse entre vistas, no elevarlo a un estado global. No crear una capa global de estado como parte de este hito.
- Para cada lectura y escritura asíncrona, hacer visibles los estados pertinentes de carga, éxito y error; no fallar en silencio.

## 5. Etiquetas del dominio

Usar estas etiquetas visibles en listados, detalle, filtros y controles. No mostrar los valores crudos de la API en la interfaz.

| Campo | Valor API | Etiqueta visible |
| --- | --- | --- |
| `status` | `received` | Recibida |
| `status` | `in_progress` | En proceso |
| `status` | `selected` | Seleccionada |
| `status` | `discarded` | Descartada |
| `stage` | `pending` | Pendiente de revisión |
| `stage` | `review` | En revisión |
| `stage` | `personal_interview` | Entrevista personal |
| `stage` | `technical_interview` | Entrevista técnica |
| `stage` | `offer_presented` | Oferta presentada |

La interfaz debe reflejar el contexto de Brasaland y del equipo de People & Talent, con el proceso de Asistente de Dirección en la sede corporativa de Medellín.

## 6. Verificación de aceptación

Antes de dar el hito por terminado, comprobar explícitamente cada punto:

### Funcionalidad

- [ ] `/` muestra las candidaturas obtenidas desde `GET /records`, con nombre completo, puesto, estado y etapa.
- [ ] Los filtros de estado y etapa usan parámetros de consulta (`useSearchParams`) y no fuerzan una recarga completa.
- [ ] La búsqueda por nombre o email funciona sin recarga completa.
- [ ] La navegación App Router abre `/candidates/[id]` con el candidato correcto y permite volver sin perder el contexto del listado.
- [ ] El detalle muestra nombre, email, teléfono, puesto, LinkedIn, CV, años de experiencia, estado, etapa y fecha de aplicación.
- [ ] Los controles del detalle actualizan estado y etapa con `PATCH /records/:id`.
- [ ] Las notas se cargan, añaden y eliminan desde el detalle usando los endpoints especificados.
- [ ] Las notas internas no se muestran en el listado ni fuera del detalle.
- [ ] Se puede registrar una candidatura con `POST /records` y editarla con `PUT /records/:id`.
- [ ] Los formularios contienen los campos requeridos por la API y los validan antes del envío.
- [ ] Las modificaciones se reflejan en la interfaz sin recarga completa.

### Experiencia, tecnología y estructura

- [ ] Cada operación asíncrona muestra estados visibles de carga, éxito y error; en las lecturas, el estado de éxito presenta los datos obtenidos.
- [ ] Los errores de API no quedan ocultos ni se presentan como una operación exitosa.
- [ ] En ningún punto de la interfaz aparecen los valores crudos de `status` o `stage`; se usan las etiquetas de este plan.
- [ ] La navegación usa App Router y no recargas completas de página.
- [ ] Hay tipos TypeScript definidos y usados para las estructuras recibidas de la API.
- [ ] Componentes, tipos y lógica de acceso a datos están organizados de forma separada.
- [ ] El estado está acotado a los componentes/vistas que lo necesitan y no se propaga innecesariamente por la jerarquía (*no prop drilling*).
- [ ] No se utilizan librerías externas de gestión de estado.
- [ ] La implementación refleja el contexto de Brasaland y People & Talent.
- [ ] La interfaz es usable y presenta la información con claridad; el diseño visual no es un criterio formal de evaluación.

## 7. Límites

- El trabajo de este hito es el frontend; la API mock ya existe y no se modifica.
- No añadir funcionalidades, campos, estados, etapas ni flujos distintos de los descritos en `BRIEFING.md`, `Context.md` y `SPECS.md`.
- No se especifican autenticación, permisos diferenciados ni otros tipos de usuario.
- No se especifica persistencia adicional ni una librería externa de gestión de estado.
