# Tareas — Backend (Fase 2)

**Incidents Analyzer API — Brasaland Digital**

**Estado General:** [ ] No iniciado | [x] En progreso | [ ] Completado

---

## Hito 1: Arquitectura Base (Día 1-2)

### H1 — Crear estructura de proyecto y dependencias

- [ ] **T001** Crear `requirements.txt` con FastAPI, python-multipart, pytest
- [ ] **T002** Crear carpeta `src/` con `__init__.py`
- [ ] **T003** Crear `src/schemas.py` con stubs de Pydantic models (AnalysisResponse, ErrorResponse)
- [ ] **T004** Crear `src/validator.py` con stub de función validate_record()
- [ ] **T005** Crear `src/analyzer.py` con stub de función analyze_valid_records()
- [ ] **T006** Crear `src/exporter.py` con stub de función generate_csv_string()
- [ ] **T007** Crear `main.py` con estructura FastAPI básica (app = FastAPI())
- [ ] **T008** Crear `tests/` con `__init__.py`

**Validación de Hito 1:**
- [ ] **T009** Verificar: `python -m pytest` funciona sin tests
- [ ] **T010** Verificar: Proyecto inicia sin errores de imports

---

## Hito 2: Módulos de Lógica (Día 2-3)

### H2.1 — Implementar validator.py

- [ ] **T011** Función `validate_record(row: dict) → tuple[bool, str]`
  - Validar location_id (presente y en VALID_LOCATIONS)
  - Validar category (presente y en VALID_CATEGORIES)
  - Validar description (presente, ≥5 caracteres)
  - Validar reporter_id (presente)
  - Validar satisfaction_score si status=CLOSED (obligatorio)
  - Validar satisfaction_score en rango 1-5 (si presente)

- [ ] **T012** Definir constantes de validación
  - VALID_LOCATIONS (14 ubicaciones: COL-01 a COL-10, FLA-01 a FLA-04)
  - VALID_CATEGORIES (5: CUSTOMER_COMPLAINT, EQUIPMENT, SUPPLY, FOOD_QUALITY, STAFF)
  - VALID_STATUSES (3: OPEN, CLOSED, DISCARDED)

**Validación de T011–T012:**
- [ ] **T013** Verificar: `python -c "from src.validator import validate_record; print('OK')"`
- [ ] **T014** Test: Registro válido retorna (True, "")
- [ ] **T015** Test: Cada regla inválida retorna (False, error_type_string)

### H2.2 — Implementar analyzer.py

- [ ] **T016** Función `analyze_valid_records(valid_records: list[dict]) → dict`
  - Contar por categoría (5 categorías)
  - Contar por status (3 estados)
  - Calcular satisfacción: suma, promedio, distribución 1-5
  - Retornar dict con estructura JSON (ver SPECS.md)

- [ ] **T017** Crear clase/dataclass AnalysisResult para encapsular resultados

**Validación de T016–T017:**
- [ ] **T018** Verificar: `python -c "from src.analyzer import analyze_valid_records; print('OK')"`
- [ ] **T019** Test: 96 registros válidos producen exactamente: 29 CUSTOMER_COMPLAINT, 17 EQUIPMENT, 22 SUPPLY, 19 FOOD_QUALITY, 9 STAFF
- [ ] **T020** Test: 96 registros válidos producen exactamente: 32 OPEN, 50 CLOSED, 14 DISCARDED
- [ ] **T021** Test: 50 registros CLOSED producen satisfacción 3.46 con distribución [4, 6, 12, 19, 9]

### H2.3 — Implementar exporter.py

- [ ] **T022** Función `generate_csv_string(summary: dict, analysis: dict) → str`
  - Generar CSV con 20+ filas
  - Columnas: metric, value, percentage
  - Incluir: resumen total, inválidos, categorías, estados, satisfacción

**Validación de T022:**
- [ ] **T023** Verificar: `python -c "from src.exporter import generate_csv_string; print('OK')"`
- [ ] **T024** Test: CSV generado tiene 20+ líneas
- [ ] **T025** Test: Primeras 3 líneas incluyen encabezado y totales

### H2.4 — Implementar schemas.py

- [ ] **T026** Crear modelo Pydantic `AnalysisResponse` con estructura JSON completa
- [ ] **T027** Crear modelo Pydantic `ErrorResponse` para errores (mensaje + código)

**Validación de T026–T027:**
- [ ] **T028** Verificar: `python -c "from src.schemas import AnalysisResponse; print('OK')"`

---

## Hito 3: Endpoints HTTP (Día 3-4)

### H3.1 — Implementar POST /api/incidents/analyze

- [ ] **T029** Crear ruta `POST /api/incidents/analyze` en main.py
- [ ] **T030** Parámetro: `file: UploadFile`
- [ ] **T031** Validación: Archivo existe (no None)
- [ ] **T032** Validación: Tamaño ≤ 10 MB (si > 10 MB: retornar 413)
- [ ] **T033** Validación: Es CSV (mimetype o extensión; si no: retornar 415)
- [ ] **T034** Validación: No está vacío (si vacío: retornar 400)
- [ ] **T035** Validación: Tiene encabezado con 9 campos exactos (si no: retornar 400)

- [ ] **T036** Lógica de procesamiento:
  - Leer CSV con módulo `csv` nativo
  - Para cada fila: llamar `validate_record()`
  - Separar válidos de inválidos
  - Contar inválidos por tipo de error
  - Llamar `analyze_valid_records()` con válidos

- [ ] **T037** Almacenar resultado en caché de sesión (variable global o dict)

- [ ] **T038** Response (HTTP 200):
  - Retornar JSON con estructura exacta de SPECS.md
  - Incluir: status, timestamp, file_name, summary, invalid_breakdown, metrics

- [ ] **T039** Error Responses:
  - 400: Archivo vacío, formato incorrecto, sin encabezado, inválido
  - 413: Tamaño > 10 MB
  - 415: No es CSV
  - 500: Error durante procesamiento

**Validación de T029–T039:**
- [ ] **T040** Test: `curl -X POST -F "file=@incidents-brasaland.csv" http://localhost:8000/api/incidents/analyze` retorna 200
- [ ] **T041** Test: JSON response contiene todas las secciones esperadas
- [ ] **T042** Test: Métricas en JSON coinciden exactamente con Context.md
- [ ] **T043** Test: POST con archivo > 10 MB retorna 413
- [ ] **T044** Test: POST con archivo .txt retorna 415
- [ ] **T045** Test: POST con archivo vacío retorna 400

### H3.2 — Implementar GET /api/incidents/results/export

- [ ] **T046** Crear ruta `GET /api/incidents/results/export` en main.py
- [ ] **T047** Validación: Existe análisis en caché (si no: retornar 404)
- [ ] **T048** Lógica: Llamar `generate_csv_string()` con resultado en caché
- [ ] **T049** Response (HTTP 200):
  - Content-Type: `text/csv`
  - Content-Disposition: `attachment; filename="incidents_analysis_results.csv"`
  - Body: String CSV con 20+ líneas

- [ ] **T050** Error Responses:
  - 404: No hay análisis en caché
  - 500: Error en generación CSV

**Validación de T046–T050:**
- [ ] **T051** Test: `curl http://localhost:8000/api/incidents/results/export` (tras POST exitoso) retorna 200
- [ ] **T052** Test: Response es descargable (Content-Disposition correcto)
- [ ] **T053** Test: CSV descargado contiene datos correctos
- [ ] **T054** Test: GET sin POST previo retorna 404

---

## Hito 4: Testing (Día 4-5)

### H4.1 — Test suite para validación

- [ ] **T055** Crear `tests/test_validator.py`
- [ ] **T056** Test: validate_record() con location_id válido retorna (True, "")
- [ ] **T057** Test: validate_record() con location_id faltante retorna (False, "missing_location_id")
- [ ] **T058** Test: validate_record() con category inválida retorna (False, "invalid_category")
- [ ] **T059** Test: validate_record() con description < 5 chars retorna (False, "empty_description")
- [ ] **T060** Test: validate_record() con reporter_id faltante retorna (False, "missing_reporter_id")
- [ ] **T061** Test: validate_record() con status=CLOSED sin score retorna (False, "closed_no_score")
- [ ] **T062** Test: validate_record() con score fuera de rango retorna (False, "score_out_of_range")

### H4.2 — Test suite para análisis

- [ ] **T063** Crear `tests/test_analyzer.py`
- [ ] **T064** Test: analyze_valid_records() con 96 registros válidos retorna 29 CUSTOMER_COMPLAINT
- [ ] **T065** Test: analyze_valid_records() retorna 17 EQUIPMENT
- [ ] **T066** Test: analyze_valid_records() retorna 22 SUPPLY
- [ ] **T067** Test: analyze_valid_records() retorna 19 FOOD_QUALITY
- [ ] **T068** Test: analyze_valid_records() retorna 9 STAFF
- [ ] **T069** Test: analyze_valid_records() retorna 32 OPEN
- [ ] **T070** Test: analyze_valid_records() retorna 50 CLOSED
- [ ] **T071** Test: analyze_valid_records() retorna 14 DISCARDED
- [ ] **T072** Test: analyze_valid_records() retorna satisfacción promedio = 3.46
- [ ] **T073** Test: analyze_valid_records() retorna distribución [4, 6, 12, 19, 9]

### H4.3 — Test suite para exportación

- [ ] **T074** Crear `tests/test_exporter.py`
- [ ] **T075** Test: generate_csv_string() retorna string con ≥20 líneas
- [ ] **T076** Test: CSV contiene encabezado "metric,value,percentage"
- [ ] **T077** Test: CSV contiene fila "Total Records,100,"
- [ ] **T078** Test: CSV contiene fila "Valid Records,96,"

### H4.4 — Test suite para endpoints

- [ ] **T079** Crear `tests/test_endpoints.py`
- [ ] **T080** Test: POST exitoso retorna 200 + JSON
- [ ] **T081** Test: POST con archivo > 10 MB retorna 413
- [ ] **T082** Test: POST con archivo vacío retorna 400
- [ ] **T083** Test: POST con archivo no-CSV retorna 415
- [ ] **T084** Test: GET sin POST previo retorna 404
- [ ] **T085** Test: GET después de POST exitoso retorna 200 + CSV

**Validación de Hito 4:**
- [ ] **T086** Verificar: `pytest -v` muestra ≥8 tests PASSED

---

## Hito 5: Validación Final (Día 5)

### H5.1 — Validar exactitud

- [ ] **T087** Ejecutar análisis con incidents-brasaland.csv contra API POST
- [ ] **T088** Comparar JSON de respuesta con valores esperados en Context.md líneas 134–157
- [ ] **T089** Verificar que todos los números coinciden exactamente

### H5.2 — Validar integración con Fase 1

- [ ] **T090** Verificar que validator.py es idéntico o derivado del script Fase 1
- [ ] **T091** Verificar que analyzer.py es idéntico o derivado del script Fase 1
- [ ] **T092** Confirmar: sin duplicación de lógica entre script y API

### H5.3 — Documentación

- [ ] **T093** Añadir docstrings a funciones críticas (validate_record, analyze_valid_records, generate_csv_string)
- [ ] **T094** Añadir comentarios inline en lógica compleja

### H5.4 — Validación final

- [ ] **T095** Ejecutar: `pytest -v` → todos los tests PASSED
- [ ] **T096** Ejecutar: POST con incidents-brasaland.csv → verificar métricas exactas
- [ ] **T097** Ejecutar: GET export → verificar CSV formateado
- [ ] **T098** Verificar: logs sin advertencias o errores

---

## Resumen de Tareas

**Total de tareas:** 98  
**Por Hito:**
- Hito 1: 10 tareas
- Hito 2: 18 tareas
- Hito 3: 26 tareas
- Hito 4: 32 tareas
- Hito 5: 12 tareas

**Estado inicial:** Todas [ ] (pendientes)
