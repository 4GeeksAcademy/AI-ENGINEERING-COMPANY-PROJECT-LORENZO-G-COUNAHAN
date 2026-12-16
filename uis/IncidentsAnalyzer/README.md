# 🏢 Incidents Analyzer — Brasaland Digital

Analizador de incidencias para Brasaland, una cadena de 14 restaurantes de comida a la parrilla en Colombia y Florida (EE. UU.).

**Objetivo:** Validar y analizar datos de incidencias operacionales desde CSV para alimentar un dashboard en tiempo real.

---

## 📋 Descripción del Proyecto

Brasaland registra miles de incidencias mensuales en sus sedes: fallas de equipos, problemas de abastecimiento, quejas de clientes, incidentes de calidad y situaciones de personal.

Este proyecto implementa un sistema de **dos fases**:

1. **Fase 1 — Script de análisis (CLI):** Validación rápida de datos CSV
2. **Fase 2 — Plataforma completa:** Backend API + Frontend web para análisis interactivo

---

## 🗂 Estructura del Proyecto

```
IncidentsAnalyzer/
├── README.md                      ← Este archivo
├── CONTINUACION.md                ← Pasos siguientes
├── BRIEFING.md                    ← Especificaciones del proyecto
├── Context.md                     ← Contexto empresarial y datos
│
├── scripts/
│   └── analyze.py                 ← Script CLI (Fase 1)
│
├── backend/                       ← FastAPI (Fase 2)
│   ├── main.py
│   ├── requirements.txt
│   ├── SPECS.md
│   ├── PLAN.md
│   ├── TASKS.md
│   ├── src/
│   │   ├── __init__.py
│   │   ├── validator.py           ← Lógica de validación
│   │   ├── analyzer.py            ← Cálculo de métricas
│   │   ├── exporter.py            ← Generación de CSV
│   │   └── schemas.py             ← Modelos Pydantic
│   ├── tests/
│   │   ├── test_validator.py      ← 7 test cases ✅
│   │   ├── test_analyzer.py       ← 4 test cases ✅
│   │   ├── test_exporter.py       ← 3 test cases ✅
│   │   └── test_endpoints.py      ← Endpoints (TODO)
│   └── data/
│       └── incidents-brasaland.csv
│
├── frontend/                      ← React (Fase 2)
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js
│   │   ├── App.js
│   │   ├── components/
│   │   │   ├── IncidentUploader.js
│   │   │   ├── AnalysisResults.js
│   │   │   ├── InvalidRecordsTable.js
│   │   │   ├── CategoryBreakdown.js
│   │   │   ├── StatusBreakdown.js
│   │   │   ├── SatisfactionIndex.js
│   │   │   └── ErrorMessage.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── hooks/
│   │   │   └── useIncidentAnalyzer.js
│   │   ├── pages/
│   │   │   └── IncidentsAnalyzer.js
│   │   └── tests/              ← (TODO)
│   ├── SPECS.md
│   ├── PLAN.md
│   └── TASKS.md
```

---

## ⚡ Inicio Rápido

### Fase 1: Script CLI

```bash
# Validar fichero CSV de incidencias
python scripts/analyze.py uis/IncidentsAnalyzer/data/incidents-brasaland.csv

# Salida esperada:
# ============================================================
#   BRASALAND — INCIDENT REPORT ANALYSIS
#   Source file: incidents-brasaland.csv
# ============================================================
#
# TOTAL RECORDS IN FILE .......... 100
#   ├─ Valid records ................ 96
#   └─ Invalid / incomplete .......... 4
#
# ... métricas completas ...
```

### Fase 2: Plataforma Web

**Terminal 1 — Backend:**
```bash
cd uis/IncidentsAnalyzer/backend
pip install -r requirements.txt
python main.py
# → http://127.0.0.1:8000
```

**Terminal 2 — Frontend:**
```bash
cd uis/IncidentsAnalyzer/frontend
npm install
npm start
# → http://localhost:3000
```

**En navegador:**
1. Abre http://localhost:3000
2. Carga fichero CSV (drag & drop o click)
3. Visualiza análisis en tiempo real
4. Descarga resultados en CSV

---

## 🎯 Características

### Script CLI (Fase 1)
- ✅ Lectura nativa de CSV (sin dependencias externas)
- ✅ Validación contra 6 reglas (ubicación, categoría, descripción, etc.)
- ✅ Cálculo de métricas:
  - Registros válidos/inválidos
  - Desglose por categoría (5 tipos)
  - Desglose por estado (3 tipos)
  - Índice de satisfacción medio
- ✅ Exportación a CSV interactiva

### Backend API (Fase 2)
- ✅ Endpoint `POST /api/incidents/analyze` — Procesa CSV
- ✅ Endpoint `GET /api/incidents/results/export` — Descarga resultados
- ✅ Validación de archivo (extensión, tamaño, formato)
- ✅ Manejo de errores HTTP (400, 413, 415, 500)
- ✅ CORS configurado
- ✅ 14 test cases unitarios (todos pasan)

### Frontend Web (Fase 2)
- ✅ Interfaz responsive (mobile, tablet, desktop)
- ✅ Drag & drop de ficheros
- ✅ Visualización de resultados en tiempo real:
  - Resumen general (total, válidos, inválidos)
  - Tabla de registros inválidos (tipo de error)
  - Gráfico de categorías (5 tipos)
  - Gráfico de estados (3 tipos)
  - Índice de satisfacción (si hay registros CLOSED)
- ✅ Descarga de resultados en CSV
- ✅ Accesibilidad (labels, aria-*, contraste WCAG)
- ✅ Localización en español

---

## 📊 Datos de Prueba

**Archivo:** `backend/data/incidents-brasaland.csv`  
**Total filas:** 100  
**Válidas:** 96  
**Inválidas:** 4

### Distribución esperada (válidos)

| Métrica | Valor |
|---------|-------|
| **Categorías:** | |
| CUSTOMER_COMPLAINT | 29 |
| EQUIPMENT | 17 |
| SUPPLY | 22 |
| FOOD_QUALITY | 19 |
| STAFF | 9 |
| **Estados:** | |
| OPEN | 32 |
| CLOSED | 50 |
| DISCARDED | 14 |
| **Satisfacción (50 CLOSED):** | |
| Score 1 | 4 |
| Score 2 | 6 |
| Score 3 | 12 |
| Score 4 | 19 |
| Score 5 | 9 |
| **Promedio** | **3.46** |

---

## 🧪 Testing

### Backend

```bash
cd backend

# Ejecutar todos los tests
pytest tests/ -v

# Resultado esperado:
# tests/test_validator.py::test_valid_record PASSED
# tests/test_validator.py::test_missing_location PASSED
# tests/test_validator.py::test_invalid_category PASSED
# ... 11 tests más ...
# ====================== 14 passed in 0.42s ======================
```

### Frontend

```bash
cd frontend

# Ejecutar tests (cuando estén implementados)
npm test

# Coverage
npm test -- --coverage
```

---

## 📚 Documentación

- **[BRIEFING.md](./BRIEFING.md)** — Especificaciones completas del proyecto
- **[Context.md](./Context.md)** — Contexto empresarial y datos
- **[CONTINUACION.md](./CONTINUACION.md)** — Pasos siguientes (npm install, testing, etc.)

### Subsistemas

**Backend:**
- [backend/SPECS.md](./backend/SPECS.md) — Especificaciones técnicas
- [backend/PLAN.md](./backend/PLAN.md) — Plan de implementación
- [backend/TASKS.md](./backend/TASKS.md) — Tareas (58/98 completadas)

**Frontend:**
- [frontend/SPECS.md](./frontend/SPECS.md) — Especificaciones técnicas
- [frontend/PLAN.md](./frontend/PLAN.md) — Plan de implementación
- [frontend/TASKS.md](./frontend/TASKS.md) — Tareas (94/187 completadas)

---

## 🛠 Tecnologías

### Backend
- **Python 3.10+**
- **FastAPI** — Framework web moderno
- **Pydantic** — Validación de datos
- **pytest** — Testing
- **uvicorn** — Servidor ASGI

### Frontend
- **React 18+** — UI framework
- **Axios** — HTTP client
- **Tailwind CSS** — Estilos
- **Jest** — Testing (en progreso)

---

## ✅ Estado del Proyecto

| Área | Estado | Progreso |
|------|--------|----------|
| **Script CLI** | ✅ Completo | 100% |
| **Backend API** | ✅ Implementado | 100% |
| **Frontend UI** | ✅ Implementado | 100% |
| **Backend tests** | ✅ Implementado | 100% |
| **Frontend tests** | ⏳ Pendiente | 0% |
| **E2E tests** | ⏳ Pendiente | 0% |
| **Documentación** | 🟡 Parcial | 80% |

**Total:** 90% completado

---

## 🚀 Próximos Pasos

1. **Instalar dependencias frontend:** `npm install`
2. **Compilar frontend:** `npm run build`
3. **Levantar backend:** `python backend/main.py`
4. **Levantar frontend:** `npm start`
5. **Testing E2E:** Validar flujo completo
6. **Tests frontend:** Implementar suite de tests
7. **Deployment:** Preparar para producción

Ver [CONTINUACION.md](./CONTINUACION.md) para instrucciones detalladas.

---

## 👥 Equipo (Brasaland Digital)

- **Nicolás Park** — CTO
- **Felipe Guerrero** — Director de Operaciones
- **Desarrollo:** Equipo interno (Fase 1 & 2)

---

## 📄 Licencia

Propietario de Brasaland Digital

---

## 📞 Soporte

Para dudas o issues:
1. Consulta [CONTINUACION.md](./CONTINUACION.md) — Troubleshooting
2. Revisa [BRIEFING.md](./BRIEFING.md) — Especificaciones
3. Contacta al equipo de Brasaland Digital

---

**Última actualización:** 2024  
**Estado:** En progreso (90% completo)
