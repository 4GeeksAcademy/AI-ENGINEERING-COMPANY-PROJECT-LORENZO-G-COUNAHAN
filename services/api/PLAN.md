# Plan de Implementación — Backend (Fase 2)

**Incidents Analyzer API — Brasaland Digital**

---

## 📋 Resumen Ejecutivo

Fase 2 Backend: Crear una API REST que exponga la lógica de validación y análisis de CSV de incidencias (desarrollada en Fase 1) mediante dos endpoints HTTP con manejo de errores y exportación de resultados.

**Requisitos Base:**
- Reutilizar completamente la lógica de Fase 1 (validación, análisis)
- 2 endpoints especificados en backend/SPECS.md
- Lectura nativa CSV (módulo `csv`)
- Sesión en memoria (sin persistencia)
- Exactitud de métricas según Context.md

---

## 🎯 Objetivos

| Objetivo | Criterio de Éxito |
|----------|-------------------|
| POST /api/incidents/analyze funcional | Acepta CSV, procesa, retorna JSON con 5 métricas exactas |
| GET /api/incidents/results/export funcional | Descarga CSV bien formateado con 1 métrica por fila |
| Validación de 6 reglas | Detecta y cuenta inválidos: location_id, category, description, reporter_id, closed_no_score, score_range |
| Métricas exactas | 96 válidos, 29 CUSTOMER_COMPLAINT, 17 EQUIPMENT, 22 SUPPLY, 19 FOOD_QUALITY, 9 STAFF, 32 OPEN, 50 CLOSED, 14 DISCARDED, satisfacción 3.46 |
| Manejo de errores | Códigos HTTP 200, 400, 413, 415, 500 con mensajes descriptivos |
| Reutilización Fase 1 | Imports de validator.py y analyzer.py (sin duplicación) |
| Testing | 8+ test cases mínimos cumplen todos |

---

## 📦 Hitos y Fases

### Hito 1: Arquitectura Base (Día 1-2)
**Objetivo:** Estructura de proyecto, dependencias, entidades.

**Tareas:**
1. [ ] Crear `requirements.txt` con `FastAPI/Flask`, `python-multipart`, `pytest`
   - FastAPI recomendado (asincrónico, mejor performance)
   - Alternativa: Flask (más simple, síncrono)
2. [ ] Crear `src/` con módulos:
   - `__init__.py`
   - `schemas.py` (Pydantic models para validación)
   - `validator.py` (reutilizado de Fase 1 o nuevo)
   - `analyzer.py` (reutilizado de Fase 1 o nuevo)
   - `exporter.py` (nuevo)
3. [ ] Crear `main.py` con estructura básica (FastAPI app o Flask app)
4. [ ] Crear `tests/` con `__init__.py`

**Validación:**
- Proyecto inicializa sin errores
- `python -m pytest` funciona (sin tests aún)
- Dependencias en `requirements.txt`

---

### Hito 2: Módulos de Lógica (Día 2-3)
**Objetivo:** Reutilizar o refactorizar lógica de Fase 1.

**Tareas:**
1. [ ] **validator.py**: Función `validate_record(row: dict) -> tuple[bool, str]`
   - Valida 6 reglas de invalidez (Context.md líneas 61-110)
   - Retorna: `(is_valid, error_type)` donde error_type es:
     - `"missing_location_id"`
     - `"invalid_category"`
     - `"empty_description"`
     - `"missing_reporter_id"`
     - `"closed_no_score"`
     - `"score_out_of_range"`
   - **Entrada:** Dict con campos del CSV
   - **Salida:** Booleano + código de error (string)

2. [ ] **analyzer.py**: Función `analyze_valid_records(valid_records: list[dict]) -> dict`
   - Calcula 5 métricas según Context.md (esperados: líneas 111-174)
   - **Entrada:** Lista de diccionarios (registros válidos)
   - **Salida:** Dict con estructura:
     ```python
     {
       "by_category": {
         "CUSTOMER_COMPLAINT": 29,
         "EQUIPMENT": 17,
         "SUPPLY": 22,
         "FOOD_QUALITY": 19,
         "STAFF": 9
       },
       "by_status": {
         "OPEN": 32,
         "CLOSED": 50,
         "DISCARDED": 14
       },
       "satisfaction": {
         "total_closed": 50,
         "scored_cases": 50,
         "average_score": 3.46,
         "distribution": {
           "1": 4, "2": 6, "3": 12, "4": 19, "5": 9
         }
       }
     }
     ```

3. [ ] **exporter.py**: Función `generate_csv_string(analysis_result: dict) -> str`
   - Convierte resultado de análisis a CSV (una métrica por fila)
   - **Entrada:** Dict de resultados (output de analyzer.py + summary)
   - **Salida:** String CSV con 20+ filas (formato según backend/SPECS.md)
   - Columnas: `metric,value,percentage`

4. [ ] **schemas.py**: Modelos Pydantic
   - `AnalysisResponse`: Response exitosa (200)
   - `ErrorResponse`: Respuesta de error (400, 413, 415, 500)

**Validación:**
- `python -c "from src.validator import validate_record; print('OK')"`
- `python -c "from src.analyzer import analyze_valid_records; print('OK')"`
- `python -c "from src.exporter import generate_csv_string; print('OK')"`

---

### Hito 3: Endpoints HTTP (Día 3-4)
**Objetivo:** Implementar POST /analyze y GET /export.

**Tareas:**

#### 3.1 POST `/api/incidents/analyze`
1. [ ] Crear ruta en `main.py`
   - Acepta: `multipart/form-data` con campo `file`
   - Parámetros: `file: UploadFile`
   - **Validaciones cliente:**
     - Archivo existe
     - Tamaño ≤ 10 MB (si > 10 MB: HTTP 413)
     - Es CSV (si no: HTTP 415)
     - No está vacío (si vacío: HTTP 400)
     - Tiene encabezado (si no: HTTP 400)

2. [ ] Lógica de procesamiento:
   - Leer CSV con módulo `csv` nativo
   - Validar encabezado (debe contener exactamente 9 campos de Context.md)
   - Para cada fila: `validate_record()` → contar inválidos por tipo
   - Separar válidos de inválidos
   - Ejecutar `analyze_valid_records()` sobre válidos
   - Almacenar resultado en **caché de sesión** (variable global o session dict)

3. [ ] Response (HTTP 200):
   - JSON exacto según backend/SPECS.md (sección 2, RF-1)
   - Incluye: `status`, `timestamp`, `file_name`, `summary`, `invalid_breakdown`, `metrics`

4. [ ] Error Responses:
   - 400 Bad Request: archivo vacío, formato incorrecto, sin encabezado
   - 413 Payload Too Large: archivo > 10 MB
   - 415 Unsupported Media Type: no es CSV
   - 500 Internal Server Error: error durante procesamiento

#### 3.2 GET `/api/incidents/results/export`
1. [ ] Crear ruta en `main.py`
   - **Parámetro:** Ninguno
   - **Entrada:** Resultado previo en caché de sesión

2. [ ] Lógica:
   - Verificar que existe análisis en caché
   - Ejecutar `generate_csv_string()` con resultado
   - Retornar fichero descargable

3. [ ] Response (HTTP 200):
   - Content-Type: `text/csv`
   - Content-Disposition: `attachment; filename="incidents_analysis_results.csv"`
   - Body: String CSV con 20+ líneas

4. [ ] Error Response:
   - 404 Not Found: no hay análisis en caché
   - 500 Internal Server Error: error en generación CSV

**Validación:**
- `curl -X POST -F "file=@incidents-brasaland.csv" http://localhost:8000/api/incidents/analyze` → JSON
- `curl http://localhost:8000/api/incidents/results/export` → CSV descargable
- Métricas en JSON coinciden exactamente con Context.md

---

### Hito 4: Testing (Día 4-5)
**Objetivo:** 8+ test cases validan la implementación.

**Tareas:**

1. [ ] `tests/test_validator.py`
   - Test cada una de las 6 reglas de invalidez
   - Validar que registros válidos retornan `(True, "")`
   - Validar que registros inválidos retornan `(False, error_type)` correcto

2. [ ] `tests/test_analyzer.py`
   - Test con 96 registros válidos (fixture desde incidents-brasaland.csv)
   - Verificar exactamente: 29 CUSTOMER_COMPLAINT, 17 EQUIPMENT, 22 SUPPLY, 19 FOOD_QUALITY, 9 STAFF
   - Verificar exactamente: 32 OPEN, 50 CLOSED, 14 DISCARDED
   - Verificar exactamente: satisfacción 3.46, distribución [4, 6, 12, 19, 9]

3. [ ] `tests/test_exporter.py`
   - Test que CSV generado tiene 20+ líneas
   - Validar estructura: columnas `metric,value,percentage`
   - Validar primeras filas (resumen, inválidos)

4. [ ] `tests/test_endpoints.py`
   - POST exitoso (200) con incidents-brasaland.csv
   - POST con archivo > 10 MB retorna 413
   - POST con archivo vacío retorna 400
   - POST con archivo no-CSV retorna 415
   - GET sin análisis previo retorna 404
   - GET después de POST retorna 200 + CSV

**Validación:**
- `pytest -v` muestra 8+ tests PASSED
- Coverage ≥ 80% (opcional pero recomendado)

---

### Hito 5: Validación Final (Día 5)
**Objetivo:** Métricas exactas, integración con Fase 1, documentación.

**Tareas:**

1. [ ] Validar exactitud de métricas
   - Ejecutar análisis con `incidents-brasaland.csv`
   - Comparar JSON vs valores esperados en Context.md líneas 134-157
   - Comparar CSV exportado vs formato esperado

2. [ ] Integración con Fase 1
   - Verificar que `validator.py` y `analyzer.py` son idénticos (o derivados) del script
   - Sin duplicación de lógica
   - Mismo comportamiento en ambos

3. [ ] Documentación mínima
   - Comentarios en funciones críticas (validator, analyzer, exporter)
   - Docstrings en módulos principales

4. [ ] README local (opcional)
   - Instrucciones: cómo instalar, ejecutar API, hacer requests

**Validación:**
- Todos los tests pasan
- POST retorna JSON con métricas exactas
- GET retorna CSV formateado correcto
- Logs limpios, sin advertencias

---

## 🗂️ Estructura Final

```
backend/
├── requirements.txt
├── main.py                 ← Aplicación FastAPI/Flask principal
├── SPECS.md                ← Especificaciones técnicas
├── PLAN.md                 ← Este archivo
├── src/
│   ├── __init__.py
│   ├── schemas.py          ← Pydantic models (AnalysisResponse, ErrorResponse)
│   ├── validator.py        ← validate_record(row) → (bool, str)
│   ├── analyzer.py         ← analyze_valid_records(list) → dict
│   └── exporter.py         ← generate_csv_string(dict) → str
└── tests/
    ├── __init__.py
    ├── test_validator.py   ← 6 test cases (una por regla)
    ├── test_analyzer.py    ← Exactitud de métricas
    ├── test_exporter.py    ← Formato CSV
    └── test_endpoints.py   ← 8+ test cases HTTP
```

---

## ✅ Checklist de Requisitos

### RFC (Requirements From Context.md)
- [ ] 6 reglas de invalidez (location_id, category, description, reporter_id, closed_no_score, score_range)
- [ ] 5 categorías exactas: CUSTOMER_COMPLAINT, EQUIPMENT, SUPPLY, FOOD_QUALITY, STAFF
- [ ] 3 estados exactos: OPEN, CLOSED, DISCARDED
- [ ] 9 campos CSV: incident_id, date, location_id, category, description, status, customer_id, satisfaction_score, reporter_id
- [ ] Validación exacta: 96 válidos, 4 inválidos (en test file)
- [ ] Métricas exactas: satisfacción 3.46, distribución [4, 6, 12, 19, 9]

### RFB (Requirements From BRIEFING.md)
- [ ] Fase 2: Integración en plataforma
- [ ] POST /api/incidents/analyze (endpoint RF-1)
- [ ] GET /api/incidents/results/export (endpoint RF-2)
- [ ] Error handling: fichero vacío, formato incorrecto, registros inválidos
- [ ] Respuesta HTTP apropiada con mensaje descriptivo

### RFS (Requirements From SPECS.md)
- [ ] 2 endpoints con códigos HTTP [200, 400, 413, 415, 500]
- [ ] JSON response con estructura definida (summary, invalid_breakdown, metrics)
- [ ] CSV response con 20+ filas (metric, value, percentage)
- [ ] Sesión en memoria (sin persistencia)
- [ ] Lectura nativa CSV (módulo `csv`, sin pandas)
- [ ] 8+ test cases mínimos

---

## 🚀 Próximos Pasos (Post-Backend)

Una vez completado el backend:
1. Frontend integra con `/api/incidents/analyze` y `/api/incidents/results/export`
2. Script de Fase 1 reutiliza `validator.py` y `analyzer.py`
3. PR a main con evidencia de tests y exactitud de métricas

---

_Plan de Implementación — Brasaland Digital | AI Engineering Track_
