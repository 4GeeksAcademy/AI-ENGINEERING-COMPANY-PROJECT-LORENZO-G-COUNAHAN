# Backend — Incidents Analyzer API

## Descripción

Backend FastAPI para el Analizador de Incidencias de Brasaland Digital.

Procesa archivos CSV de incidencias, valida registros según 6 reglas de integridad, calcula métricas y genera reportes.

## Ubicación

```
services/
  api/              ← Backend (FastAPI - puerto 8000)
    ├── main.py
    ├── requirements.txt
    ├── src/
    │   ├── validator.py
    │   ├── analyzer.py
    │   ├── exporter.py
    │   └── schemas.py
    └── tests/
```

## Requisitos

- Python 3.8+
- pip

## Instalación

```bash
cd services/api
pip install -r requirements.txt
```

## Ejecución

```bash
cd services/api
python main.py
```

API disponible en: http://127.0.0.1:8000
Documentación: http://127.0.0.1:8000/docs

## Endpoints

### POST /api/incidents/analyze

Cargar y analizar un archivo CSV.

**Request:**
- multipart/form-data
- `file`: archivo CSV (máx. 10 MB)

**Response:**
```json
{
  "valid_records": 96,
  "invalid_records": 4,
  "categories": {...},
  "statuses": {...},
  "satisfaction_average": 3.46,
  "invalid_records_breakdown": {...}
}
```

### GET /api/incidents/results/export

Descargar últimos resultados en CSV.

**Response:**
- Archivo CSV descargable

## Tests

```bash
cd services/api
python -m pytest tests/
```

14/14 tests pasando ✅

## Documentación

Ver archivos de especificación:
- `SPECS.md` - Especificaciones
- `PLAN.md` - Plan de implementación
- `TASKS.md` - Checklist de tareas

## Autor

Desarrollado para Brasaland Digital
