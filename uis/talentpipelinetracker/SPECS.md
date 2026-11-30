# SPECS — Brasaland · Talent Pipeline Tracker

## 1. Propósito

Construir el frontend de una herramienta interna para que el equipo de People & Talent de Brasaland gestione el proceso de selección de candidaturas. Reemplazará el seguimiento disperso entre una hoja de cálculo compartida, documentos separados para notas y correos para actualizar estados.

La herramienta debe permitir consultar el pipeline, filtrar y buscar candidaturas, revisar y actualizar los datos de cada persona, registrar candidaturas y gestionar sus notas internas. El backend REST ya está disponible; el alcance de este proyecto es el frontend.

## 2. Usuario y contexto

- **Usuario principal:** equipo de People & Talent de Brasaland.
- **Responsable que solicita la herramienta:** Ashley Turner, People Manager.
- **Necesidad operativa:** gestionar una campaña activa de selección con más de 100 candidaturas en menos de dos semanas.
- **Proceso de selección:** Asistente de Dirección.
- **Empresa y ubicación del puesto:** Brasaland; sede corporativa en Medellín.
- **Perfil buscado:** experiencia en asistencia ejecutiva, manejo de agenda y viajes corporativos, e inglés profesional.

No se especifican cuentas, permisos diferenciados ni otros tipos de usuario.

## 3. Alcance funcional

### 3.1 Listado de candidaturas

- Mostrar las candidaturas obtenidas desde `GET /records`.
- Mostrar de un vistazo nombre completo, puesto, estado y etapa.
- Permitir filtrar por estado y etapa con parámetros de consulta, usando `useSearchParams`.
- Permitir buscar por nombre o email sin recargar la página.
- Mostrar un estado de carga y un mensaje de error si la obtención de datos falla.

### 3.2 Detalle de candidatura

- Usar la ruta `/candidates/[id]` y obtener los datos de `GET /records/:id`.
- Mostrar los campos disponibles requeridos por el contexto: nombre, email, teléfono, puesto, LinkedIn, enlace al CV, años de experiencia, estado, etapa y fecha de aplicación.
- Permitir cambiar estado y etapa mediante `PATCH /records/:id`.
- Mostrar las notas de `GET /records/:id/notes`.
- Permitir añadir notas mediante `POST /records/:id/notes` y eliminarlas mediante `DELETE /records/:id/notes/:note_id`.
- Las notas internas se muestran únicamente en el detalle del candidato.

### 3.3 Gestión de candidaturas

- Proporcionar un formulario para registrar una candidatura mediante `POST /records`.
- Proporcionar un formulario para editar una candidatura mediante `PUT /records/:id`.
- Validar antes del envío los campos requeridos por la API.
- Mostrar feedback de éxito o error tras cada envío.
- Tras operaciones `PATCH`, `PUT` o `POST`, actualizar la interfaz sin recargar la página completa.

Los campos de los formularios y las estructuras de datos deben corresponder a la especificación del backend; este documento no añade ni presupone campos requeridos adicionales.

## 4. Estados y etiquetas visibles

Los valores internos de la API deben traducirse en la interfaz a estas etiquetas. No se deben mostrar los valores crudos de estado o etapa.

### Estado (`status`)

| Valor API | Etiqueta visible |
| --- | --- |
| `received` | Recibida |
| `in_progress` | En proceso |
| `selected` | Seleccionada |
| `discarded` | Descartada |

### Etapa (`stage`)

| Valor API | Etiqueta visible |
| --- | --- |
| `pending` | Pendiente de revisión |
| `review` | En revisión |
| `personal_interview` | Entrevista personal |
| `technical_interview` | Entrevista técnica |
| `offer_presented` | Oferta presentada |

## 5. API e integración

- **Documentación:** [Tracker API](https://playground.4geeks.com/tracker/api/v1/docs)
- **URL base:** `https://playground.4geeks.com/tracker/api/v1`
- **Variable de entorno:** `NEXT_PUBLIC_API_URL`
- **Lecturas y escrituras requeridas:**

| Operación | Método y ruta |
| --- | --- |
| Listar candidaturas | `GET /records` |
| Obtener candidatura | `GET /records/:id` |
| Actualizar estado o etapa | `PATCH /records/:id` |
| Listar notas | `GET /records/:id/notes` |
| Añadir nota | `POST /records/:id/notes` |
| Eliminar nota | `DELETE /records/:id/notes/:note_id` |
| Registrar candidatura | `POST /records` |
| Editar candidatura | `PUT /records/:id` |

Todas las peticiones deben gestionarse de forma asíncrona con `async/await`. La interfaz debe comunicar la carga y los errores con claridad, sin fallos silenciosos.

## 6. Tecnología y restricciones

- Next.js con App Router.
- React y TypeScript.
- Tailwind CSS y ESLint, según el comando de inicialización del hito.
- No usar librerías externas de gestión de estado como Redux, Zustand o Jotai; el estado con hooks de React es suficiente.
- Definir y utilizar tipos TypeScript para las estructuras recibidas de la API.
- Navegar con el sistema de rutas de Next.js, sin recargas completas.

## 7. Rutas y organización

### Rutas requeridas

| Ruta | Uso |
| --- | --- |
| `/` | Listado y búsqueda de candidaturas |
| `/candidates/[id]` | Detalle de una candidatura y sus notas |

### Organización del código

Separar de forma clara la lógica de acceso a datos, los tipos y los componentes. La estructura propuesta por el hito contempla:

- `/components`
- `/types`
- `/lib` o `/services`
- `/hooks` si aplica
- Rutas y páginas dentro de la estructura del App Router de Next.js.

## 8. Estados de interfaz y feedback

- Cada operación de obtención de datos debe contemplar al menos los estados de carga, éxito y error.
- Las listas y el detalle deben comunicar los errores de lectura si falla la petición.
- Cada envío de formulario debe comunicar éxito o error.
- Las mutaciones deben reflejarse en la interfaz sin exigir una recarga completa de página.

## 9. Criterios de aceptación

- El listado presenta correctamente los datos obtenidos de la API.
- Los filtros por estado y etapa usan parámetros de consulta y funcionan sin recarga completa.
- La búsqueda por nombre o email funciona sin recarga completa.
- El detalle corresponde al ID solicitado y muestra todos los campos indicados.
- Estado y etapa se actualizan desde el detalle usando `PATCH`.
- Las notas se pueden listar, añadir y eliminar desde el detalle.
- Se pueden registrar candidaturas con `POST` y editar con `PUT`.
- Los campos requeridos se validan antes de enviar los formularios.
- Las operaciones asíncronas muestran los estados y feedback indicados.
- Los valores de estado y etapa se presentan siempre con las etiquetas legibles de este documento.
- Las notas internas solo aparecen en el detalle de la candidatura.
- Se usan tipos TypeScript para los datos de la API y el App Router para navegación y rutas dinámicas.
- La implementación refleja el contexto de Brasaland y People & Talent.

## 10. Límites y elementos no especificados

- El proyecto cubre el frontend; la API mock ya está desplegada y no se modifica.
- Los nombres, tipos, valores y campos requeridos de la API se toman de su documentación; no se redefinen aquí.
- No se especifican autenticación, permisos, roles, despliegue, persistencia adicional ni funcionalidades distintas a las enumeradas en este documento y en el briefing/contexto.
- El diseño visual no se evalúa formalmente; la interfaz debe ser usable y presentar la información con claridad.
- El contexto de inicio indica la ruta `/uis/talent-pipeline-tracker/`, mientras que en este repositorio la carpeta de trabajo creada es `uis/talentpipelinetracker/`. Este documento se encuentra en la carpeta existente y no cambia su nombre.
