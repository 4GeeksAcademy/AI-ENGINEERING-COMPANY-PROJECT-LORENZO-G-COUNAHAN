# 🚀 Servidor Incidents Analyzer — En Vivo

## ✅ Estado Actual

| Componente | URL | Estado |
|-----------|-----|--------|
| **Frontend (React)** | http://localhost:3000 | 🟢 Activo |
| **Backend (FastAPI)** | http://127.0.0.1:8000 | 🟢 Activo |
| **API Docs** | http://127.0.0.1:8000/docs | 🟢 Accesible |

---

## 📱 Acceso al Frontend

Abre tu navegador en:
```
http://localhost:3000
```

Verás la interfaz completa con:
- 📤 Carga de archivos (drag & drop)
- 📊 Visualización de resultados en tiempo real
- 📥 Descarga de CSV de análisis
- ⚠️ Alertas de registros inválidos

---

## ⚙️ Acceso a la API (Backend)

### Documentación Interactiva (Swagger)
```
http://127.0.0.1:8000/docs
```

Aquí puedes probar los endpoints directamente.

### Endpoints Disponibles

#### 1. Cargar y Analizar CSV
```
POST /api/incidents/analyze
```

**Parámetro:** archivo CSV multipart/form-data  
**Retorna:** JSON con análisis completo

**Ejemplo con curl:**
```bash
curl -X POST "http://127.0.0.1:8000/api/incidents/analyze" \
  -F "file=@incidents-brasaland.csv"
```

#### 2. Descargar Resultados
```
GET /api/incidents/results/export
```

**Retorna:** Archivo CSV descargable  

**Ejemplo con curl:**
```bash
curl -X GET "http://127.0.0.1:8000/api/incidents/results/export" \
  -o resultados.csv
```

---

## 📂 Estructura del Proyecto

```
/uis/IncidentsAnalyzer/
├── frontend/              ← React app (localhost:3000)
│   ├── src/
│   │   ├── components/    (7 componentes)
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── services/      (api.js)
│   └── package.json
│
├── backend/               ← FastAPI app (127.0.0.1:8000)
│   ├── main.py           (app + endpoints)
│   ├── src/
│   │   ├── validator.py  (6 reglas de validación)
│   │   ├── analyzer.py   (cálculo de métricas)
│   │   └── exporter.py   (generación CSV)
│   ├── requirements.txt
│   └── tests/            (14 tests ✅)
│
└── scripts/               ← CLI (Fase 1)
    └── analyze.py        (script standalone)
```

---

## 📋 Flujo de Uso

1. **Carga el archivo:**
   - Ve a http://localhost:3000
   - Arrastra `incidents-brasaland.csv` o selecciona con el botón

2. **Frontend procesa:**
   - Valida el archivo (formato, tamaño)
   - Envía a `/api/incidents/analyze`

3. **Backend analiza:**
   - Aplica 6 reglas de validación
   - Calcula métricas
   - Retorna JSON

4. **Frontend visualiza:**
   - Desglose por categorías
   - Desglose por estado
   - Índice de satisfacción
   - Tabla de registros inválidos

5. **Descarga resultados:**
   - Haz clic en "Exportar a CSV"
   - Se descarga `analysis-results-TIMESTAMP.csv`

---

## 🧪 Pruebas

### Archivo de Prueba
Ubicación: `/uis/IncidentsAnalyzer/data/incidents-brasaland.csv`

**Contenido esperado:**
- **Total:** 100 registros
- **Válidos:** 96
- **Inválidos:** 4

**Desglose válidos:**
- CUSTOMER_COMPLAINT: 29
- EQUIPMENT: 17
- SUPPLY: 22
- FOOD_QUALITY: 19
- STAFF: 9

**Desglose estado:**
- OPEN: 32
- CLOSED: 50
- DISCARDED: 14

**Satisfacción (50 cerrados):**
- Puntaje 1: 4
- Puntaje 2: 6
- Puntaje 3: 12
- Puntaje 4: 19
- Puntaje 5: 9
- **Promedio: 3.46**

---

## 📊 Respuesta Esperada del API

```json
{
  "valid_records": 96,
  "invalid_records": 4,
  "categories": {
    "CUSTOMER_COMPLAINT": 29,
    "EQUIPMENT": 17,
    "SUPPLY": 22,
    "FOOD_QUALITY": 19,
    "STAFF": 9
  },
  "statuses": {
    "OPEN": 32,
    "CLOSED": 50,
    "DISCARDED": 14
  },
  "satisfaction_scores": {
    "1": 4,
    "2": 6,
    "3": 12,
    "4": 19,
    "5": 9
  },
  "satisfaction_average": 3.46,
  "invalid_records_breakdown": {
    "Missing location_id": 1,
    "Invalid or missing category": 1,
    "Empty description": 1,
    "CLOSED without satisfaction_score": 1
  }
}
```

---

## 🔧 Troubleshooting

### Frontend no carga
```bash
# Verifica que Node.js está corriendo
ps aux | grep node

# Ver logs
tail -f /tmp/frontend.log
```

### Backend retorna error
```bash
# Verifica que Python está corriendo
ps aux | grep main.py

# Ver logs
tail -f /tmp/backend.log

# Verifica que los puertos están disponibles
netstat -tuln | grep -E "3000|8000"
```

### Revisar logs
```bash
# Backend
cat /tmp/backend.log

# Frontend
cat /tmp/frontend.log
```

---

## 🛑 Detener Servicios

```bash
# Matar el backend
pkill -f "python3 main.py"

# Matar el frontend
pkill -f "npm start"
```

---

## ✨ Notas

- El frontend está en **español** (es-ES)
- Validación triple: componente + hook + API
- Backend cachea el último análisis en memoria
- Soporta archivos hasta 10 MB
- Tests unitarios: 14/14 ✅

---

**¡El sistema está completamente funcional! 🚀**
