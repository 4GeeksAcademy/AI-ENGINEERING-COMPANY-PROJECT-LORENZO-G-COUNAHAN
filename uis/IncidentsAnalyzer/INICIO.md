# 🎯 INCIDENTS ANALYZER — Tu Sistema Está Listo

## ✅ Estado Actual

| Componente | URL | Estado |
|-----------|-----|--------|
| **Frontend (React)** | http://localhost:3000 | 🟢 ACTIVO |
| **Backend (FastAPI)** | http://127.0.0.1:8000 | 🟢 ACTIVO |
| **API Docs** | http://127.0.0.1:8000/docs | 🟢 ACCESIBLE |

---

## 🚀 ¿Qué Hacer Ahora?

### **Opción 1: Ver el Frontend**
Abre tu navegador en:
```
http://localhost:3000
```

Verás la interfaz completa con:
- 📤 Área para cargar archivos CSV (drag & drop)
- 📊 Visualización de resultados en tiempo real
- 📊 Desglose por categorías
- 📊 Desglose por estado
- 📊 Índice de satisfacción
- 📥 Botón para descargar CSV

**Demo:**
1. Carga el archivo `incidents-brasaland.csv`
2. Espera a que se procese
3. Visualiza los resultados
4. Descarga el CSV de análisis

---

### **Opción 2: Probar el API (desde terminal)**

#### Cargar y analizar CSV:
```bash
curl -X POST "http://127.0.0.1:8000/api/incidents/analyze" \
  -F "file=@/uis/IncidentsAnalyzer/data/incidents-brasaland.csv"
```

**Resultado esperado:**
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

#### Descargar resultados en CSV:
```bash
curl -X GET "http://127.0.0.1:8000/api/incidents/results/export" \
  -o resultados.csv && cat resultados.csv
```

---

### **Opción 3: Explorar la Documentación API**

Abre en tu navegador:
```
http://127.0.0.1:8000/docs
```

Verás la documentación interactiva de Swagger UI donde puedes probar los endpoints directamente.

---

## 📂 Estructura del Proyecto

```
/uis/IncidentsAnalyzer/
├── frontend/              ← React (puerto 3000)
│   ├── src/
│   │   ├── components/    (7 componentes)
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── services/
│   └── package.json
│
├── backend/               ← FastAPI (puerto 8000)
│   ├── main.py           (app + endpoints)
│   ├── src/
│   │   ├── validator.py  (6 reglas de validación)
│   │   ├── analyzer.py   (cálculo de métricas)
│   │   └── exporter.py   (generación CSV)
│   ├── requirements.txt
│   └── tests/            (14 tests ✅)
│
├── scripts/               ← CLI (Fase 1)
│   └── analyze.py        (script standalone)
│
└── data/
    └── incidents-brasaland.csv  (100 registros de prueba)
```

---

## 📊 Capacidades del Sistema

### ✅ Fase 1: Script CLI
- Script `analyze.py` para análisis desde terminal
- Validación de 6 reglas de integridad
- Cálculo de métricas exactas
- Exportación a CSV interactiva

### ✅ Fase 2.A: Backend (FastAPI)
- 2 endpoints REST: `/analyze` y `/export`
- Validación de archivos
- Manejo de errores HTTP
- CORS habilitado
- 14 tests unitarios (100% passing)

### ✅ Fase 2.B: Frontend (React)
- Interfaz responsive (mobile, tablet, desktop)
- Drag & drop para carga de archivos
- Visualización de resultados en tiempo real
- Descarga de CSV
- Alertas de errores
- Localización en español

---

## 🔍 Validaciones Implementadas

El sistema verifica 6 reglas de integridad en cada registro:

1. **Falta location_id** — Código de ubicación obligatorio
2. **Category faltante o inválida** — Debe ser una de 5 categorías válidas
3. **Description vacía o muy corta** — Mínimo 5 caracteres
4. **Falta reporter_id** — ID del reportero obligatorio
5. **CLOSED sin satisfaction_score** — Registros cerrados requieren puntaje
6. **Satisfaction_score fuera de rango** — Debe estar entre 1 y 5

---

## 📈 Métricas Calculadas

Sobre los registros **válidos**, el sistema calcula:

### Desglose por Categoría
- CUSTOMER_COMPLAINT
- EQUIPMENT
- SUPPLY
- FOOD_QUALITY
- STAFF

### Desglose por Estado
- OPEN (abiertos)
- CLOSED (cerrados)
- DISCARDED (descartados)

### Índice de Satisfacción
- Distribución de puntajes (1 a 5)
- Promedio de satisfacción
- Solo en registros CLOSED

---

## 🔧 Troubleshooting

### "No puedo ver el frontend"
```bash
# Verifica que Node está corriendo
ps aux | grep node | grep -v grep

# Ver logs
tail -f /tmp/frontend.log
```

### "El API retorna error"
```bash
# Verifica que Python está corriendo
ps aux | grep main.py | grep -v grep

# Ver logs
tail -f /tmp/backend.log
```

### "Revisar puertos disponibles"
```bash
netstat -tuln | grep -E "3000|8000"
```

---

## 🛑 Detener Servicios (si necesitas)

```bash
# Detener frontend
pkill -f "npm start"

# Detener backend
pkill -f "python3 main.py"
```

---

## 📚 Documentación Adicional

| Documento | Contenido |
|-----------|-----------|
| **[QUICK_START.md](QUICK_START.md)** | Acceso rápido (URLs, ejemplos curl) |
| **[SERVIDOR.md](SERVIDOR.md)** | Detalles de endpoints y troubleshooting |
| **[README.md](README.md)** | Descripción general del proyecto |
| **[BRIEFING.md](BRIEFING.md)** | Requisitos Fase 1 y 2 |
| **[Context.md](Context.md)** | Contexto de Brasaland |
| **backend/SPECS.md** | Especificaciones del backend |
| **backend/PLAN.md** | Plan de implementación |
| **backend/TASKS.md** | Checklist de tareas |
| **frontend/SPECS.md** | Especificaciones del frontend |
| **frontend/PLAN.md** | Plan de implementación |
| **frontend/TASKS.md** | Checklist de tareas |

---

## 🎓 Ejemplo de Uso Completo

### Desde el Frontend

1. **Abre** http://localhost:3000
2. **Arrastra** `incidents-brasaland.csv` al área de carga
3. **Espera** a que se procese (debería ser instantáneo)
4. **Visualiza:**
   - ✓ 96 registros válidos
   - ✗ 4 registros inválidos (con detalles de qué falló)
   - 📊 Desglose por 5 categorías
   - 📊 Desglose por 3 estados
   - ⭐ Satisfacción promedio: 3.46
5. **Descarga** el CSV de resultados

### Desde la Terminal

```bash
# Cargar y analizar
curl -X POST "http://127.0.0.1:8000/api/incidents/analyze" \
  -F "file=@/uis/IncidentsAnalyzer/data/incidents-brasaland.csv" \
  | python -m json.tool

# Descargar resultados
curl -X GET "http://127.0.0.1:8000/api/incidents/results/export" \
  > mi_analisis.csv

# Ver contenido
head -20 mi_analisis.csv
```

---

## 🚀 Stack Tecnológico

| Capa | Tecnología | Versión |
|-----|-----------|---------|
| **Frontend** | React | 18.x |
| **Backend** | FastAPI | 0.100+ |
| **Python** | Python | 3.12 |
| **Node.js** | Node.js | 24.24 |
| **Testing** | unittest | Python built-in |

---

## ✨ Características Destacadas

✅ **Validación Triple:** Componente → Hook → API  
✅ **Sin Pandas:** Python nativo para CSV (como se requirió)  
✅ **14 Tests:** Backend 100% testeado  
✅ **Responsive:** Funciona en cualquier dispositivo  
✅ **CORS Habilitado:** Se comunica correctamente  
✅ **Localización:** Interfaz en español  
✅ **Drag & Drop:** Carga fácil de archivos  

---

## 🎯 Próximas Fases (Opcionales)

- Tests unitarios para frontend (Jest)
- Tests E2E (Cypress)
- Dockerización (Docker + Docker Compose)
- CI/CD (GitHub Actions)
- Deployment (AWS, Vercel, Heroku)

---

## 📞 Resumen Rápido

| Necesidad | Acción |
|-----------|--------|
| **Ver interfaz web** | Abre http://localhost:3000 |
| **Probar API** | Abre http://127.0.0.1:8000/docs |
| **Cargar archivo** | Arrastra CSV al navegador |
| **Ver resultados** | Se mostran automáticamente |
| **Descargar análisis** | Haz clic en "Exportar" |
| **Usar desde terminal** | Usa `curl` contra los endpoints |

---

**¡Tu sistema está completamente operacional y listo para usar! 🎉**

**Próximo paso:** Abre http://localhost:3000 en tu navegador
