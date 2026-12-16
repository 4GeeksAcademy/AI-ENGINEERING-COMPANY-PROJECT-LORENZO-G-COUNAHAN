# Especificaciones de Diseño — Backend (Fase 2)

**Incidents Analyzer API — Brasaland Digital**

---

## 1. Propósito y Alcance

### Propósito
Proporcionar una API REST que procese ficheros CSV de incidencias operativas de Brasaland, valide sus registros según reglas predefinidas, calcule métricas agregadas y devuelva resultados en formato JSON y CSV.

### Alcance
Este documento especifica **solamente la Fase 2 (Integración en plataforma)** del proyecto. Asume que la Fase 1 (script `analyze.py`) ya está implementada y validada.

**Incluye:**
- Endpoint para carga y análisis de ficheros CSV
- Endpoint para exportación de resultados en CSV
- Validación de registros según reglas de Brasaland
- Cálculo de 5 métricas principales
- Gestión de errores con códigos HTTP apropiados

**Excluye:**
- Lógica de análisis (reutilizada del script de Fase 1)
- Almacenamiento persistente en base de datos
- Autenticación/autorización
- Rate limiting
- WebSockets o análisis en tiempo real

---

## 2. Requisitos Funcionales

### RF-1: Endpoint de Análisis de CSV
**POST `/api/incidents/analyze`**

**Entrada:**
- Fichero CSV en formato `multipart/form-data`
- Campo de formulario: `file` (tipo: archivo)
- Restricciones:
  - Tamaño máximo: 10 MB
  - Formato: CSV con encoding UTF-8
  - Encabezado requerido: sí

**Proceso:**
1. Validar que el fichero existe y es CSV
2. Cargar el fichero en memoria
3. Ejecutar lógica de validación del script (reutilizada)
4. Calcular las 5 métricas sobre registros válidos
5. Contabilizar registros inválidos por tipo de error

**Salida (JSON):**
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
        "1": 4,
        "2": 6,
        "3": 12,
        "4": 19,
        "5": 9
      }
    }
  }
}
```

**Códigos HTTP:**
- `200 OK` – Análisis completado exitosamente
- `400 Bad Request` – Fichero vacío, formato incorrecto o sin encabezado
- `413 Payload Too Large` – Fichero > 10 MB
- `415 Unsupported Media Type` – No es CSV
- `500 Internal Server Error` – Error de procesamiento

---

### RF-2: Endpoint de Exportación de Resultados
**GET `/api/incidents/results/export`**

**Entrada:**
- Sin parámetros
- Requisito: Debe haber un análisis previo en sesión/caché

**Proceso:**
1. Recuperar último análisis de la sesión/caché
2. Transformar métricas a formato CSV (una métrica por fila)
3. Generar fichero descargable

**Salida:**
Fichero CSV con estructura:
```
metric,value,percentage
Total Records,100,
Valid Records,96,96.0
Invalid Records,4,4.0
Missing location_id,1,25.0
Invalid category,1,25.0
Empty description,1,25.0
Closed case no score,1,25.0
CUSTOMER_COMPLAINT,29,30.2
EQUIPMENT,17,17.7
SUPPLY,22,22.9
FOOD_QUALITY,19,19.8
STAFF,9,9.4
OPEN,32,33.3
CLOSED,50,52.1
DISCARDED,14,14.6
Avg Satisfaction Score,3.46,
Score 1 - Very Dissatisfied,4,8.0
Score 2 - Dissatisfied,6,12.0
Score 3 - Neutral,12,24.0
Score 4 - Satisfied,19,38.0
Score 5 - Very Satisfied,9,18.0
```

**Headers HTTP:**
```
Content-Type: text/csv
Content-Disposition: attachment; filename="incidents_analysis_results.csv"
```

**Códigos HTTP:**
- `200 OK` – Fichero generado y descargado
- `404 Not Found` – No hay análisis previo en sesión
- `500 Internal Server Error` – Error de generación del fichero

---

## 3. Requisitos No Funcionales

### RNF-1: Performance
- Tiempo de respuesta para 100 registros: < 2 segundos
- Tiempo de respuesta para 1,000 registros: < 10 segundos
- Uso de memoria: < 512 MB para ficheros de 10 MB

### RNF-2: Confiabilidad
- El análisis debe ser determinístico: mismo fichero = mismo resultado
- Validación exacta según reglas de Context.md
- Manejo de caracteres especiales (tildas, caracteres latinos)

### RNF-3: Mantenibilidad
- Lógica de validación y análisis extraída en módulos reutilizables
- Sin duplicación de código respecto a la Fase 1
- Código comentado en secciones críticas
- Estructura clara de carpetas y archivos

---

## 4. Restricciones y Límites

### Técnicas
- **Lenguaje:** Python 3.10+
- **Framework:** FastAPI o Flask
- **Lectura CSV:** Nativa (módulo `csv`, sin pandas)
- **Dependencias:** `python-multipart`
- **Sesión:** En memoria (no persistente entre reinicios)
- **Almacenamiento:** Ninguno (salvo caché de sesión)

### Funcionales
- Máximo 1 análisis activo por sesión
- No se guardan análisis históricos
- El fichero debe contener exactamente los campos definidos en Context.md
- Las métricas se calculan SOLO sobre registros válidos

### Datos
- Campos obligatorios según Context.md (9 columnas)
- Categorías válidas: `CUSTOMER_COMPLAINT`, `EQUIPMENT`, `SUPPLY`, `FOOD_QUALITY`, `STAFF`
- Estados válidos: `OPEN`, `CLOSED`, `DISCARDED`
- Escala de satisfacción: 1–5 (enteros)

---

## 5. Arquitectura y Estructura de Código

### Organización de carpetas
```
backend/
├── requirements.txt
├── main.py                 # Aplicación principal (FastAPI)
├── src/
│   ├── __init__.py
│   ├── validator.py        # Validación de registros
│   ├── analyzer.py         # Cálculo de métricas
│   ├── exporter.py         # Generación de CSV
│   └── schemas.py          # Modelos Pydantic
├── tests/
│   ├── __init__.py
│   ├── test_validator.py
│   ├── test_analyzer.py
│   └── test_endpoints.py
└── .env.example
```

### Módulos principales

#### `src/schemas.py`
```python
# Modelos Pydantic para validación de entrada/salida
class AnalysisResponse(BaseModel):
    status: str
    timestamp: str
    file_name: str
    summary: dict
    invalid_breakdown: dict
    metrics: dict
```

#### `src/validator.py`
```python
# Reutilizado de analyze.py
def validate_record(row: dict) -> tuple[bool, str]:
    """Valida un registro individual. Retorna (is_valid, error_type)"""
    pass
```

#### `src/analyzer.py`
```python
# Reutilizado de analyze.py
def analyze_valid_records(valid_records: list[dict]) -> dict:
    """Calcula las 5 métricas sobre registros válidos"""
    pass
```

#### `src/exporter.py`
```python
# Generación de CSV
def generate_csv(analysis_result: dict) -> str:
    """Convierte resultado de análisis a formato CSV"""
    pass
```

---

## 6. Especificación de Endpoints

| Método | Ruta | Descripción | Autenticación |
|--------|------|-------------|---------------|
| POST | `/api/incidents/analyze` | Cargar y analizar CSV | No requerida |
| GET | `/api/incidents/results/export` | Descargar últimos resultados | No requerida |

---

## 7. Flujo de Datos

```
Usuario (Frontend)
    ↓ 1. POST /api/incidents/analyze + CSV
Backend API
    ↓ 2. Validar fichero
    ↓ 3. Cargar en memoria
    ↓ 4. Ejecutar validator (cada registro)
    ↓ 5. Ejecutar analyzer (registros válidos)
    ↓ 6. Guardar en caché de sesión
    ↓ 7. Retornar JSON
Usuario (Frontend)
    ↓ 8. Mostrar resultados en UI
    ↓ 9. GET /api/incidents/results/export
Backend API
    ↓ 10. Recuperar de caché
    ↓ 11. Generar CSV
    ↓ 12. Enviar fichero descargable
Usuario (Frontend)
    ↓ 13. Descargar CSV
```

---

## 8. Validación de Datos

### Reglas de invalidez (según Context.md)
1. **Falta `location_id`**: campo vacío o no en lista válida (COL-01..COL-10, FLA-01..FLA-04)
2. **Category inválida**: campo vacío o no en lista de 5 categorías
3. **Description vacía**: campo vacío o < 5 caracteres
4. **Falta `reporter_id`**: campo vacío
5. **CLOSED sin score**: status = CLOSED y satisfaction_score vacío/null
6. **Score fuera de rango**: valor no entre 1 y 5

---

## 9. Consideraciones de Seguridad

- ✅ Validar tamaño de fichero antes de procesar
- ✅ Usar tempfiles para almacenamiento temporal
- ✅ Limpiar memoria después de análisis
- ✅ Sanitizar nombres de fichero en respuesta
- ✅ Respuestas de error sin exponer stack traces

---

## 10. Testing

### Test Cases Mínimos
- [ ] Análisis exitoso con CSV válido (100 registros, 96 válidos)
- [ ] Rechazo de CSV vacío
- [ ] Rechazo de fichero > 10 MB
- [ ] Rechazo de CSV sin encabezado
- [ ] Rechazo de fichero que no es CSV
- [ ] Exactitud de métricas (validar contra valores esperados de Context.md)
- [ ] Exportación de CSV bien formada
- [ ] Error 404 cuando se intenta exportar sin análisis previo

---

## 11. Notas de Implementación

- **Lectura nativa obligatoria**: Usar módulo `csv` de Python estándar (sin pandas)
- **Reutilización obligatoria**: Importar `validator.py` y `analyzer.py` del script de Fase 1
- **Sin persistencia**: Los resultados se pierden al reiniciar la aplicación
- **Determinismo**: Mismo CSV debe producir siempre el mismo resultado
- **Exactitud**: Comparar métricas con valores esperados en Context.md para validación

---

_Especificación de Diseño — Brasaland Digital | AI Engineering Track_
