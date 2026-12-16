# Frontend — Incidents Analyzer

## Descripción

Interfaz React para el Analizador de Incidencias de Brasaland Digital.

Permite cargar archivos CSV, visualizar resultados en tiempo real y descargar reportes.

## Ubicación

```
uis/
  backoffice/           ← Frontend (React - puerto 3000)
    ├── package.json
    ├── public/
    └── src/
        ├── components/
        ├── pages/
        ├── hooks/
        └── services/
```

## Requisitos

- Node.js 16+
- npm 8+

## Instalación

```bash
cd uis/backoffice
npm install
```

## Ejecución (Desarrollo)

```bash
cd uis/backoffice
npm start
```

Frontend disponible en: http://localhost:3000

## Compilación (Producción)

```bash
cd uis/backoffice
npm run build
```

Genera carpeta `/build` lista para deploy.

## Componentes

- **IncidentUploader** - Carga de archivos
- **AnalysisResults** - Visualización de resultados
- **CategoryBreakdown** - Desglose por categorías
- **StatusBreakdown** - Desglose por estado
- **InvalidRecordsTable** - Tabla de errores
- **SatisfactionIndex** - Índice de satisfacción
- **ErrorMessage** - Mensajes de error

## Tecnologías

- React 18
- Axios (HTTP client)
- CSS personalizado
- Accesibilidad (WCAG)

## Características

✅ Drag & drop para cargas
✅ Validación triple (componente + hook + API)
✅ Interfaz responsive
✅ Localización español
✅ Alertas detalladas

## Documentación

Ver archivos de especificación:
- `SPECS.md` - Especificaciones
- `PLAN.md` - Plan de implementación
- `TASKS.md` - Checklist de tareas

## Autor

Desarrollado para Brasaland Digital
