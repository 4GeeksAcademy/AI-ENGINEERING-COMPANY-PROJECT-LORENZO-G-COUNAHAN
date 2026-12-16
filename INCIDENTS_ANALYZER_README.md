# Incidents Analyzer — Brasaland Digital

## Descripción General

Sistema completo de análisis de incidencias operativas para Brasaland, cadena de restaurantes de comida a la parrilla.

**Fase 1:** Script CLI para validación de archivos CSV  
**Fase 2:** API REST + Interfaz web para análisis en producción

---

## 🗂️ Estructura del Proyecto

Sigue la estructura estándar del monorepo:

```
AI-ENGINEERING-COMPANY-PROJECT-LORENZO-G-COUNAHAN/
│
├── scripts/
│   ├── analyze.py              ← Script de análisis (Fase 1)
│   ├── incidents-brasaland.csv ← Archivo de prueba (100 registros)
│   └── ...
│
├── services/
│   └── api/                    ← Backend (FastAPI - Fase 2)
│       ├── main.py
│       ├── requirements.txt
│       ├── src/
│       │   ├── validator.py    (6 reglas de validación)
│       │   ├── analyzer.py     (cálculo de métricas)
│       │   ├── exporter.py     (generación CSV)
│       │   └── schemas.py      (modelos Pydantic)
│       ├── tests/              (14 tests ✅)
│       └── README.md
│
└── uis/
    └── backoffice/             ← Frontend (React - Fase 2)
        ├── src/
        │   ├── components/     (7 componentes)
        │   ├── pages/
        │   ├── hooks/
        │   └── services/
        ├── public/
        ├── package.json
        └── README.md
```

---

## 🚀 Inicio Rápido

### **Opción 1: Ver el Interfaz Web**

```bash
# Terminal 1 - Backend
cd services/api
python main.py

# Terminal 2 - Frontend
cd uis/backoffice
npm install  # Solo primera vez
npm start
```

Luego abre: http://localhost:3000

### **Opción 2: Usar el Script CLI**

```bash
cd scripts
python analyze.py incidents-brasaland.csv
```

### **Opción 3: Probar el API Directamente**

```bash
# Cargar y analizar
curl -X POST "http://127.0.0.1:8000/api/incidents/analyze" \
  -F "file=@scripts/incidents-brasaland.csv"

# Ver documentación interactiva
# http://127.0.0.1:8000/docs
```

---

## 📊 Capacidades

### ✅ Fase 1: Script CLI

- Lectura nativa de CSV (sin pandas)
- Validación de 6 reglas de integridad
- Cálculo de 4 métricas principales
- Exportación a CSV interactiva

**Ubicación:** `scripts/analyze.py`

### ✅ Fase 2.A: Backend (FastAPI)

- 2 endpoints REST
- Validación de archivos
- Manejo de errores HTTP
- CORS habilitado
- 14 tests unitarios (100% passing)

**Ubicación:** `services/api/`  
**Puerto:** 8000  
**Docs:** http://127.0.0.1:8000/docs

### ✅ Fase 2.B: Frontend (React)

- Interfaz responsive (mobile/tablet/desktop)
- Drag & drop para cargas
- Visualización en tiempo real
- Descarga de CSV
- Localización español

**Ubicación:** `uis/backoffice/`  
**Puerto:** 3000

---

## 🔍 Validaciones (6 Reglas)

El sistema detecta automáticamente:

1. **Falta location_id** — Código de ubicación obligatorio
2. **Category faltante o inválida** — Debe ser una de 5 categorías válidas
3. **Description vacía o muy corta** — Mínimo 5 caracteres
4. **Falta reporter_id** — ID del reportero obligatorio
5. **CLOSED sin satisfaction_score** — Registros cerrados requieren puntaje
6. **Satisfaction_score fuera de rango** — Debe estar entre 1 y 5

---

## 📈 Métricas Calculadas

Sobre registros **válidos**, el sistema genera:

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
- Distribución de puntajes (1-5)
- Promedio de satisfacción
- Solo en registros CLOSED

---

## 📊 Resultado Esperado (incidents-brasaland.csv)

| Métrica | Valor |
|---------|-------|
| Total registros | 100 |
| Válidos | 96 |
| Inválidos | 4 |
| **CUSTOMER_COMPLAINT** | 29 |
| **EQUIPMENT** | 17 |
| **SUPPLY** | 22 |
| **FOOD_QUALITY** | 19 |
| **STAFF** | 9 |
| **OPEN** | 32 |
| **CLOSED** | 50 |
| **DISCARDED** | 14 |
| **Satisfacción Prom.** | 3.46 |

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología | Versión |
|-----|-----------|---------|
| Frontend | React | 18.x |
| Backend | FastAPI | 0.100+ |
| Runtime | Python | 3.12 |
| Node.js | Node.js | 24.24 |
| Testing | unittest | Built-in |

---

## 📚 Documentación

### Por Componente

- **[services/api/README.md](services/api/README.md)** — Backend
- **[services/api/SPECS.md](services/api/SPECS.md)** — Especificaciones backend
- **[services/api/PLAN.md](services/api/PLAN.md)** — Plan de implementación backend

- **[uis/backoffice/README.md](uis/backoffice/README.md)** — Frontend
- **[uis/backoffice/SPECS.md](uis/backoffice/SPECS.md)** — Especificaciones frontend
- **[uis/backoffice/PLAN.md](uis/backoffice/PLAN.md)** — Plan de implementación frontend

### Contexto

- **[/CONTEXT.md](CONTEXT.md)** — Contexto de Brasaland Digital
- **[/BRIEFING.md](BRIEFING.md)** — Requisitos completos
- **[/memory-bank](memory-bank)** — Memoria del proyecto

---

## ✨ Características Destacadas

✅ **Validación Triple:** Componente → Hook → API  
✅ **Sin Pandas:** Python nativo para CSV  
✅ **14 Tests:** Backend 100% testeado  
✅ **Responsive:** Funciona en cualquier dispositivo  
✅ **CORS Habilitado:** Se comunica correctamente  
✅ **Localización:** Interfaz en español  
✅ **Drag & Drop:** Carga fácil de archivos  
✅ **Error Handling:** Alertas detalladas

---

## 🚀 URLs Disponibles

| Componente | URL | Estado |
|-----------|-----|--------|
| **Frontend** | http://localhost:3000 | Dev |
| **Backend** | http://127.0.0.1:8000 | Dev |
| **API Docs** | http://127.0.0.1:8000/docs | Interactive |

---

## 🧪 Tests

### Backend

```bash
cd services/api
python -m pytest tests/
```

**Resultado:** 14/14 tests pasando ✅

### Frontend

Tests unitarios pendientes (Jest + React Testing Library)

---

## 📝 Notas de Desarrollo

### Variables de Entorno

Ninguna requerida actualmente. El backend cachea resultados en memoria.

### Puertos

- Frontend: **3000** (React dev server)
- Backend: **8000** (FastAPI)

### Límites de Archivo

- Máximo tamaño: **10 MB**
- Formato: **CSV**
- Codificación: **UTF-8**

---

## 🎯 Próximas Fases (Opcionales)

- Tests unitarios para frontend (Jest)
- Tests E2E (Cypress)
- Dockerización (Docker + Docker Compose)
- CI/CD (GitHub Actions)
- Deployment (AWS, Vercel, Heroku)

---

## 📞 Soporte

Para problemas específicos:

1. **Frontend no carga:** Revisa `uis/backoffice/` y `npm install`
2. **Backend retorna error:** Revisa `services/api/` y logs
3. **Archivo no se carga:** Verifica formato CSV y tamaño (< 10 MB)

---

## 📄 Licencia

Proyecto educativo — Brasaland Digital

---

**Desarrollado por:** Sistema de IA 🤖  
**Fecha:** Diciembre 2024  
**Estado:** ✅ COMPLETO Y OPERACIONAL
