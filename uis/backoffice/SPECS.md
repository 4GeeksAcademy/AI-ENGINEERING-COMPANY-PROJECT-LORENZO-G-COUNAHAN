# Especificaciones de Diseño — Frontend (Fase 2)

**Incidents Analyzer UI — Brasaland Digital**

---

## 1. Propósito y Alcance

### Propósito
Proporcionar una interfaz web que permita a usuarios del departamento de Operaciones de Brasaland cargar ficheros CSV de incidencias, visualizar el análisis de validación y métricas en tiempo real, e importar los resultados en CSV para uso en hojas de cálculo.

### Alcance
Este documento especifica **solamente la Fase 2 (Integración en plataforma)** del proyecto. Asume que la Fase 1 (script `analyze.py`) y el backend (API) están implementados.

**Incluye:**
- Página de análisis integrada en el backoffice
- Componente de carga de fichero (drag & drop + selector)
- Visualización de métricas y resultados
- Botón de descarga de CSV
- Comunicación de errores y registros inválidos al usuario

**Excluye:**
- Lógica de validación (reside en backend)
- Almacenamiento de resultados históricos
- Autenticación (asumida existente en backoffice)
- Gráficos avanzados o dashboards
- Edición manual de resultados

---

## 2. Requisitos Funcionales

### RF-1: Página de Análisis de Incidencias
**Ruta:** `/backoffice/incidents-analyzer`

**Contenido:**
Una página con dos secciones principales:
1. **Sección de Carga** (arriba)
2. **Sección de Resultados** (abajo, inicialmente oculta)

**Acceso:**
- Disponible solo para usuarios autenticados del backoffice
- Integrada en menú de navegación existente del backoffice

---

### RF-2: Componente de Carga de Fichero
**Nombre:** `IncidentUploader`

**Funcionalidad:**
- Área de **drag & drop** que acepte ficheros CSV
- Botón alternativo "Seleccionar fichero" (file input)
- Validación de lado cliente:
  - Solo ficheros con extensión `.csv`
  - Tamaño máximo 10 MB
  - Mensaje de error si incumple: "Solo se permiten ficheros CSV menores de 10 MB"

**Comportamiento:**
1. Usuario suelta/selecciona fichero
2. Componente valida formato y tamaño
3. Si es válido: envía `POST /api/incidents/analyze` con fichero
4. Durante carga: muestra spinner/indicador de progreso
5. Si es inválido: muestra mensaje de error en rojo

**Restricciones:**
- Una sola carga activa a la vez
- Deshabilitar botón/área durante procesamiento

---

### RF-3: Visualización de Resultados
**Nombre:** `AnalysisResults`

**Aparición:**
- Se muestra solo después de un análisis exitoso
- Reemplaza la sección de carga (ocultando el `IncidentUploader`)
- Incluye botón "Nuevo Análisis" para volver a cargar

**Contenido (en orden):**

#### 3.1 Resumen General
```
TOTAL DE REGISTROS .................. 100
├─ Registros válidos ................ 96
└─ Registros inválidos .............. 4
```

#### 3.2 Desglose de Registros Inválidos
Si hay registros inválidos (count > 0), mostrar tabla:

| Tipo de Error | Cantidad |
|---|---|
| Falta location_id | 1 |
| Categoría faltante o inválida | 1 |
| Descripción vacía o corta | 1 |
| Caso cerrado sin puntuación | 1 |

(Solo mostrar filas donde cantidad > 0)

#### 3.3 Desglose por Categoría
Tabla con columnas: `Categoría | Cantidad | Porcentaje`

Ejemplo:
| Categoría | Cantidad | Porcentaje |
|---|---|---|
| CUSTOMER_COMPLAINT | 29 | 30.2% |
| EQUIPMENT | 17 | 17.7% |
| SUPPLY | 22 | 22.9% |
| FOOD_QUALITY | 19 | 19.8% |
| STAFF | 9 | 9.4% |

#### 3.4 Desglose por Estado
Tabla con columnas: `Estado | Cantidad | Porcentaje`

| Estado | Cantidad | Porcentaje |
|---|---|---|
| OPEN | 32 | 33.3% |
| CLOSED | 50 | 52.1% |
| DISCARDED | 14 | 14.6% |

#### 3.5 Índice de Satisfacción
(Solo mostrar si hay casos CLOSED)

```
Casos con puntuación: 50 de 50
Puntuación promedio: 3.46 / 5.00

├─ Score 1 (Muy insatisfecho) ......... 4   (8.0%)
├─ Score 2 (Insatisfecho) ............ 6   (12.0%)
├─ Score 3 (Neutral) ................ 12  (24.0%)
├─ Score 4 (Satisfecho) ............. 19  (38.0%)
└─ Score 5 (Muy satisfecho) ......... 9   (18.0%)
```

---

### RF-4: Botón de Descarga
**Elemento:** Botón "Descargar Resultados (CSV)"

**Ubicación:** Bajo la sección de resultados

**Comportamiento:**
1. Click → solicita `GET /api/incidents/results/export`
2. Si existe análisis previo: descarga fichero `incidents_analysis_results.csv`
3. Si no hay análisis: muestra error "No hay resultados para descargar. Carga un fichero primero."

**Restricciones:**
- Deshabilitado mientras no haya resultado visible
- Solo habilitado después de análisis exitoso

---

### RF-5: Comunicación de Errores
**Tipos de error y mensajes:**

| Escenario | Mensaje | Tipo |
|---|---|---|
| Fichero vacío | "El fichero está vacío" | Error |
| Fichero inválido | "Formato de fichero no válido" | Error |
| Fichero > 10 MB | "Fichero demasiado grande (máximo 10 MB)" | Error |
| Sin encabezado | "El fichero CSV no tiene encabezados válidos" | Error |
| Error servidor (5xx) | "Error al procesar el fichero. Intenta de nuevo." | Error |
| Registros inválidos | "Se encontraron 4 registros inválidos (ver detalles abajo)" | Advertencia |

**Ubicación:** 
- Errores fatales (impiden análisis): arriba del `IncidentUploader` en color rojo
- Advertencias (análisis completado): arriba del `AnalysisResults` en color naranja

---

## 3. Requisitos No Funcionales

### RNF-1: Performance
- Carga de página: < 2 segundos
- Validación de cliente: inmediata (< 500 ms)
- Tiempo de respuesta de servidor: se muestra spinner hasta 10 segundos
- Descarga de CSV: < 1 segundo

### RNF-2: Usabilidad
- Interfaz responsive (funciona en desktop, tablet, móvil)
- Drag & drop intuitivo (claro que se puede soltar fichero)
- Mensajes claros en español
- Tablas legibles con alineación derecha de números

### RNF-3: Accesibilidad
- Botones con `aria-label` descriptivos
- Contraste de colores WCAG AA mínimo
- Tablas con encabezados semánticos (`<th>`)
- Indicadores visuales de estado (spinner, loading)

### RNF-4: Compatibilidad
- Navegadores modernos (Chrome, Firefox, Safari, Edge)
- Versión mínima: ES6/ECMAScript 2015
- Responsive design para pantallas 320px–1920px

---

## 4. Restricciones y Límites

### Técnicas
- **Framework:** React 18+ o Next.js 13+
- **Styling:** Tailwind CSS o módulos CSS
- **Librerías:** Axios o fetch para HTTP (sin descargas específicas)
- **Gestión de estado:** React Hooks (useState, useCallback)
- **Build:** Vite o Next.js

### Funcionales
- Una sola carga activa a la vez
- No se guardan resultados en localStorage
- No hay paginación (máximo 100 registros)
- No hay exportación a otros formatos (solo CSV)
- No hay edición de resultados

### Interfaz
- Máximo 5 tablas en pantalla simultaneamente
- Tamaño máximo de números mostrados: sin decimales excepto porcentajes (2 dígitos)
- Rango de satisfacción: siempre 1–5

---

## 5. Estructura de Componentes

```
pages/
└── backoffice/
    └── incidents-analyzer.jsx     # Página principal

components/
├── IncidentUploader.jsx            # Carga de fichero (drag & drop)
├── AnalysisResults.jsx             # Visualización de resultados
├── InvalidRecordsTable.jsx         # Tabla de registros inválidos
├── CategoryBreakdown.jsx           # Tabla de categorías
├── StatusBreakdown.jsx             # Tabla de estados
├── SatisfactionIndex.jsx           # Índice de satisfacción
└── ErrorMessage.jsx                # Componente de error reutilizable

hooks/
└── useIncidentAnalyzer.js          # Custom hook para lógica de análisis

services/
└── api.js                          # Cliente HTTP para /api/incidents/*

styles/
└── incidents-analyzer.module.css   # Estilos locales (opcional)
```

---

## 6. Especificación de Componentes

### 6.1 IncidentUploader
**Props:** `{ onAnalysisStart, onAnalysisError }`

**Estado:**
- `loading: boolean` – indicador de carga
- `error: string | null` – mensaje de error
- `fileName: string | null` – nombre del fichero cargado

**Métodos:**
```javascript
function handleDrop(e: DragEvent): void  // Procesa fichero soltado
function handleFileSelect(e: ChangeEvent): void  // Procesa fichero seleccionado
function validateAndUpload(file: File): Promise<AnalysisResponse>
```

---

### 6.2 AnalysisResults
**Props:** `{ data: AnalysisResponse, onNewAnalysis }`

**Renderiza:**
1. Resumen general
2. (Condicional) Tabla de inválidos si count > 0
3. Tabla de categorías
4. Tabla de estados
5. (Condicional) Índice de satisfacción si CLOSED > 0
6. Botón "Descargar Resultados"

---

### 6.3 Componentes de Tabla (reutilizables)
**Props:** `{ data: array, columns: array }`

Ejemplo:
```javascript
<CategoryBreakdown 
  categories={[
    { name: 'CUSTOMER_COMPLAINT', count: 29, percentage: 30.2 },
    // ...
  ]}
/>
```

---

## 7. Flujo de Usuario

```
1. Usuario navega a /backoffice/incidents-analyzer
   ↓
2. Ve sección de carga (IncidentUploader)
   ↓
3. Suelta/selecciona fichero CSV
   ↓
4. Validación cliente (extensión, tamaño)
   ├─ Si falla: muestra error en rojo
   └─ Si OK: spinner + POST a /api/incidents/analyze
   ↓
5. Servidor responde con JSON
   ├─ Si error: muestra ErrorMessage
   └─ Si OK: oculta carga y muestra AnalysisResults
   ↓
6. Usuario ve todas las métricas
   ├─ Advertencia si hay inválidos
   └─ Tablas con categorías, estados, satisfacción
   ↓
7. Usuario puede:
   a) Descargar CSV → GET /api/incidents/results/export
   b) "Nuevo Análisis" → vuelve al paso 2
```

---

## 8. Formato de Datos (Interfaz)

### Request (desde frontend a backend)
```
POST /api/incidents/analyze
Content-Type: multipart/form-data

file: [fichero CSV de 100 filas máximo]
```

### Response (desde backend a frontend)
```json
{
  "status": "success",
  "timestamp": "2024-01-30T14:23:45Z",
  "file_name": "incidents-brasaland.csv",
  "summary": {
    "total_records": 100,
    "valid_records": 96,
    "invalid_records": 4
  },
  "invalid_breakdown": {
    "missing_location_id": 1,
    "invalid_category": 1,
    "empty_description": 1,
    "closed_no_score": 1
  },
  "metrics": {
    "by_category": { /* ... */ },
    "by_status": { /* ... */ },
    "satisfaction": { /* ... */ }
  }
}
```

---

## 9. Consideraciones de Seguridad

- ✅ Validar extensión de fichero en cliente (`.csv`)
- ✅ Validar tamaño en cliente (< 10 MB)
- ✅ No mostrar rutas de servidor en mensajes de error
- ✅ Sanitizar nombres de fichero en UI
- ✅ No almacenar fichero CSV en localStorage
- ✅ HTTPS requerido en producción

---

## 10. Mensajes y Localización

**Idioma:** Español (España/Latinoamérica)

| Texto | Ubicación |
|---|---|
| "Análisis de Incidencias" | Título de página |
| "Arrastra tu fichero CSV aquí" | Área de drag & drop |
| "o haz clic para seleccionar" | Fallback si drag & drop no soportado |
| "Cargando..." | Spinner durante POST |
| "Registros inválidos encontrados" | Encabezado de tabla |
| "Descargar Resultados (CSV)" | Botón |
| "Nuevo Análisis" | Botón para resetear |

---

## 11. Testing

### Test Cases Mínimos
- [ ] Componente se renderiza sin errores
- [ ] Drag & drop acepta CSV y rechaza otros formatos
- [ ] Validación cliente rechaza fichero > 10 MB
- [ ] POST exitoso dispara `onAnalysisStart`
- [ ] Error HTTP muestra `ErrorMessage`
- [ ] Tabla de categorías se renderiza con datos correctos
- [ ] Botón "Descargar CSV" envía GET a endpoint correcto
- [ ] Responsive design funciona en 3+ breakpoints

---

## 12. Notas de Implementación

- **Sin duplicación:** Usar custom hook `useIncidentAnalyzer` para reutilizar lógica de HTTP
- **Componentes reutilizables:** Las tablas deben ser genéricas
- **Exactitud de datos:** Comparar métricas mostradas con valores esperados de Context.md
- **UX continua:** Mantener consistencia visual con resto del backoffice

---

_Especificación de Diseño — Brasaland Digital | AI Engineering Track_
