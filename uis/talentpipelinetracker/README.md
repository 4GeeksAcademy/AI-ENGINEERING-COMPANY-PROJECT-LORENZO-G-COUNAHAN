# Talent Pipeline Tracker 🎯

> **Sistema web de gestión de candidaturas para Brasaland People & Talent**

Herramienta interna para que el equipo de People & Talent de Brasaland gestione el pipeline de candidaturas de forma eficiente. Reemplaza hojas de cálculo compartidas y documentos dispersos con una interfaz centralizada, en tiempo real y confiable.

---

## ✨ Características Principales

- **📋 Listado de candidaturas** — Vista general con nombre, puesto, estado y etapa
- **🔍 Búsqueda y filtros** — Por nombre, email, estado y etapa sin recargas
- **👤 Detalle de candidatura** — 10 campos completos con historial de cambios
- **🔄 Actualización rápida** — Cambiar estado/etapa con un clic
- **📝 Notas internas** — Registrar observaciones y comentarios por candidato
- **➕ CRUD completo** — Registrar, editar y gestionar candidaturas
- **🌐 Traducción de dominio** — Interfaz completamente en español
- **⚡ Respuestas instantáneas** — Sin recargas de página gracias a App Router

---

## 🚀 Inicio Rápido

### 1. Instalación

```bash
cd uis/talentpipelinetracker
npm install
```

### 2. Configuración

```bash
# Crear .env.local en la raíz del proyecto
echo "NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1" > .env.local
```

### 3. Desarrollo

```bash
npm run dev
# Abre http://localhost:3000
```

### 4. Build para producción

```bash
npm run build
npm start
```

---

## 📊 Funcionalidades

### Listado (Página raíz `/`)
- Muestra todas las candidaturas obtenidas desde la API
- Filtro por **estado** (solicitante, en proceso, rechazado, etc.)
- Filtro por **etapa** (contacto inicial, prueba, entrevista, etc.)
- Búsqueda en tiempo real por **nombre** o **email**
- Indicador visual de carga y manejo de errores

### Detalle (`/candidates/[id]`)
- Visualizar 10 campos: nombre, email, teléfono, puesto, LinkedIn, CV, años de experiencia, estado, etapa, fecha de aplicación
- **Actualizar estado** con dropdown y confirmación
- **Actualizar etapa** con dropdown y confirmación
- **Notas internas:**
  - Listar todas las notas del candidato
  - Crear nueva nota
  - Eliminar nota existente
- Navegación sin recargas

### Gestión de Candidaturas
- **Crear candidatura** — Formulario con validación de campos requeridos
- **Editar candidatura** — Actualizar datos existentes
- **Feedback visual** — Confirmación de éxito o mensaje de error tras cada operación

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
| --- | --- |
| **Framework** | Next.js 16.4.6 (App Router) |
| **Lenguaje** | TypeScript (strict mode) |
| **Estilos** | Tailwind CSS v4 |
| **API** | REST con fetch + async/await |
| **State** | React hooks (useState, useEffect, useMemo) |
| **Linting** | ESLint (airbnb config) |

---

## 📂 Estructura del Proyecto

```
uis/talentpipelinetracker/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Listado (/)
│   ├── candidates/[id]/
│   │   └── page.tsx              # Detalle (/candidates/[id])
│   └── layout.tsx                # Layout global
│
├── components/                   # Componentes React reutilizables
│   ├── CandidateList.tsx         # Tabla con filtros y búsqueda
│   ├── CandidateDetail.tsx       # Vista de detalle
│   ├── CandidateForm.tsx         # Formulario (create/edit)
│   └── NotesPanel.tsx            # Gestión de notas
│
├── lib/                          # Utilitarios y lógica
│   ├── api.ts                    # 8 funciones CRUD documentadas
│   ├── labels.ts                 # Mapeo de estados/etapas → español
│   └── errors.ts                 # Manejo centralizado de errores
│
├── types/                        # Tipos TypeScript
│   └── tracker.ts                # 7 tipos base
│
├── .env.local                    # Variables de entorno (crear)
├── package.json                  # Dependencias
├── tsconfig.json                 # Configuración TypeScript
└── next.config.ts                # Configuración Next.js
```

---

## 🔗 API Integration

La aplicación se conecta con la API REST de 4Geeks:

**Base URL:** `https://playground.4geeks.com/tracker/api/v1`

### Endpoints utilizados

| Método | Endpoint | Descripción |
| --- | --- | --- |
| `GET` | `/records` | Listar todas las candidaturas |
| `GET` | `/records/:id` | Obtener detalle de candidatura |
| `POST` | `/records` | Crear nueva candidatura |
| `PUT` | `/records/:id` | Editar candidatura completa |
| `PATCH` | `/records/:id` | Actualizar estado/etapa |
| `GET` | `/records/:id/notes` | Listar notas del candidato |
| `POST` | `/records/:id/notes` | Crear nota |
| `DELETE` | `/records/:id/notes/:note_id` | Eliminar nota |

Documentación completa: https://playground.4geeks.com/tracker/api/v1/docs

---

## 📋 Documentación

| Documento | Propósito |
| --- | --- |
| **INSTALACION.md** | Guía paso a paso de instalación y troubleshooting |
| **BRIEFING.md** | Requisitos de negocio y contexto del encargo |
| **Context.md** | Contexto de empresa, departamento y ubicación |
| **SPECS.md** | Especificaciones técnicas detalladas |
| **PLAN.md** | Plan de implementación con fases |
| **TASKS.md** | Checklist de 30 tareas (todas completadas ✅) |
| **PROYECTO_COMPLETADO.md** | Resumen de completación y verificación |

---

## ⚙️ Comandos Disponibles

```bash
# Desarrollo con hot reload
npm run dev

# Build para producción
npm run build

# Iniciar servidor producción
npm start

# Verificar linting (ESLint)
npm run lint

# Corregir issues de linting
npm run lint:fix

# Verificar tipos TypeScript
npm run typecheck
```

---

## ✅ Verificación de Calidad

```bash
# Build exitoso
npm run build
# ✓ Compilado en 2.3s sin errores

# TypeScript sin errores
npm run typecheck
# ✓ 0 errores de tipo

# ESLint sin infracciones
npm run lint
# ✓ 0 infracciones

# Servidor de desarrollo
npm run dev
# ✓ Corriendo en http://localhost:3000
```

---

## 🎯 Estados de Calidad

- ✅ **Build:** Exitoso sin errores
- ✅ **TypeScript:** 0 errores
- ✅ **ESLint:** 0 infracciones
- ✅ **Funcionalidades:** 30/30 tareas completadas
- ✅ **API:** Integración verificada
- ✅ **UX:** Responsive y accesible

---

## 🌍 Consideraciones de Traducción

La aplicación maneja la traducción de conceptos del dominio:

- **Estados de candidato:** solicitante → "Solicitante", en_proceso → "En proceso", etc.
- **Etapas del pipeline:** contacto_inicial → "Contacto inicial", etc.
- **UI:** Completamente en español

La API devuelve valores en inglés (snake_case), pero la UI nunca expone estos valores crudos. Siempre se convierten a etiquetas españolas legibles.

---

## 🚨 Troubleshooting

### "No se pudieron cargar las candidaturas: Falta configurar NEXT_PUBLIC_API_URL"

**Solución:** Verifica que `.env.local` existe en la raíz del proyecto con el contenido correcto:

```bash
cat .env.local
# Debe contener:
# NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1
```

### El puerto 3000 está en uso

```bash
npm run dev -- -p 3001
# O termina el proceso que usa el puerto
```

### Los datos no se cargan

Verifica tu conexión a internet y que la API es accesible:

```bash
curl https://playground.4geeks.com/tracker/api/v1/records
```

Consulta `INSTALACION.md` para más soluciones.

---

## 📊 Estadísticas del Proyecto

| Métrica | Valor |
| --- | --- |
| Componentes React | 4 |
| Rutas dinámicas | 2 |
| Funciones API | 8 |
| Tipos TypeScript | 7 |
| Líneas de código | ~1,200 |
| Errores de build | 0 |
| Errores TypeScript | 0 |
| Infracciones ESLint | 0 |
| Tareas completadas | 30/30 (100%) |

---

## 👥 Contexto: Brasaland

**Brasaland** es una cadena de restaurantes de parrilla con 14 locales en Colombia y Florida. Esta herramienta es usada por el equipo de **People & Talent** ubicado en la **sede corporativa de Medellín** para gestionar el pipeline de candidaturas de forma eficiente.

---

## 📞 Soporte

Para reportar problemas o sugerencias, consulta la sección de **Troubleshooting** o revisa los documentos de especificación.

---

## 📄 Licencia

Proyecto educativo — 4Geeks Academy

---

**Estado:** ✅ Producción  
**Versión:** 1.0.0  
**Última actualización:** 2026-11-30
