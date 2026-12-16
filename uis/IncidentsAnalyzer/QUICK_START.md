# ⚡ Quick Start — Incidents Analyzer

## 🚀 Servicios Activos AHORA

```
Frontend:   http://localhost:3000       ✅
Backend:    http://127.0.0.1:8000       ✅
API Docs:   http://127.0.0.1:8000/docs  ✅
```

## 📱 Para Ver el Frontend

Simplemente abre en tu navegador:

```
http://localhost:3000
```

Verás:
- 📤 Área de carga de archivos (drag & drop)
- 📊 Resultados del análisis en tiempo real
- 📥 Botón para descargar CSV
- ⚠️ Alertas si hay registros inválidos

## 🧪 Para Probar el API (desde terminal)

### Cargar y analizar CSV
```bash
curl -X POST "http://127.0.0.1:8000/api/incidents/analyze" \
  -F "file=@/uis/IncidentsAnalyzer/data/incidents-brasaland.csv"
```

### Descargar resultados
```bash
curl -X GET "http://127.0.0.1:8000/api/incidents/results/export" \
  -o resultados.csv
```

### Ver documentación interactiva
Abre en navegador:
```
http://127.0.0.1:8000/docs
```

## 📊 Resultado Esperado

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
  "satisfaction_average": 3.46
}
```

## 🛑 Detener Servicios (si necesitas)

```bash
pkill -f "npm start"      # Frontend
pkill -f "python3 main.py" # Backend
```

## 📚 Documentación Completa

- **[SERVIDOR.md](SERVIDOR.md)** — Acceso rápido, ejemplos curl, troubleshooting
- **[README.md](README.md)** — Descripción general del proyecto
- **[BRIEFING.md](BRIEFING.md)** — Requisitos y especificaciones
- **[Context.md](Context.md)** — Contexto de Brasaland

---

**¡El sistema está completamente funcional y listo para usar! 🎉**
