# Incidents Analyzer — Brasaland

**Sistema de análisis y validación de reportes de incidencias operativas para la cadena Brasaland**

---

## 📋 Descripción del proyecto

Sistema completo (backend + frontend) para procesar, validar y analizar los reportes de incidencias operativas que se registran en las 14 sedes de Brasaland (Colombia y Florida).

El sistema incluye:

- **Backend (Python):** Script de validación, procesamiento y análisis de datos CSV
- **Frontend (React/Next.js):** Dashboard interactivo para visualizar métricas y reportes
- **Data pipeline:** Ingesta de CSV, validación de registros, generación de reportes

---

## 📂 Estructura del proyecto

```
IncidentsAnalyzer/
├── Context.md              # Briefing del proyecto y especificaciones
├── README.md               # Este archivo
├── BRIEFING.md            # (por crear) Resumen ejecutivo
├── SPECS.md               # (por crear) Especificaciones técnicas
├── PLAN.md                # (por crear) Plan de implementación
│
├── frontend/              # Aplicación React/Next.js
│   ├── package.json
│   ├── pages/
│   ├── components/
│   └── ...
│
├── backend/               # API y scripts Python
│   ├── requirements.txt
│   ├── src/
│   ├── tests/
│   └── ...
│
├── data/                  # Archivos de datos
│   ├── raw/incidents-brasaland.csv
│   ├── processed/
│   └── ...
│
└── docs/                  # Documentación adicional
```

---

## 🎯 Stakeholders

- **Nicolás Park (CTO)** – Dirección técnica
- **Felipe Guerrero (Director de Operaciones)** – Usuario principal
- **Ashley Turner (RRHH)** – Consumidor de reportes exportados en CSV

---

## 📖 Documentación

- [Context.md](./Context.md) – Briefing completo del proyecto, estructura de datos, reglas de validación
- BRIEFING.md *(pendiente)*
- SPECS.md *(pendiente)*
- PLAN.md *(pendiente)*

---

## 🚀 Próximos pasos

1. Crear BRIEFING.md con resumen ejecutivo
2. Crear SPECS.md con especificaciones técnicas
3. Crear PLAN.md con cronograma de desarrollo
4. Implementar backend (Python)
5. Implementar frontend (React/Next.js)
6. Integración y testing

---

_Proyecto interno Brasaland Digital — 4Geeks Academy · AI Engineering Track_
