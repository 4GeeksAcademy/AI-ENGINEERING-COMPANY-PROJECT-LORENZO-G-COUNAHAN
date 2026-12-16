# Analizador de Incidencias — Script y Panel de Control

> **Antes de empezar:** Lee tu `Context.md` antes de escribir código — define los nombres exactos de los campos del CSV, las categorías válidas, los estados posibles y los valores esperados que debe producir tu implementación.

## 🎯 Tu reto

📌 **Estás construyendo sobre tu copia del monorepo de la empresa seleccionada al inicio del curso — no en un repositorio nuevo.**

El departamento de operaciones de tu empresa gestiona las incidencias de sus sedes: quejas de clientes, fallos de equipamiento, problemas de abastecimiento, incidentes de calidad de alimentos y situaciones relacionadas con personal. Acaban de preparar un fichero CSV con 100 registros extraídos de su sistema — la primera muestra de un volumen real de datos que podría alcanzar el millón de líneas.

El problema es que ese fichero no puede enviarse a una herramienta de IA. Contiene información sensible de clientes: identificadores personales, correos electrónicos, datos de contacto. El análisis tiene que ocurrir internamente.

Tu responsable técnico ha decidido proceder en dos fases. Primero, un script en Python para validar rápidamente que el proceso de análisis funciona sobre los 100 registros de prueba. Si el resultado es correcto, el script se ejecutará sobre el fichero de producción completo. Una vez confirmado que la lógica es sólida, la funcionalidad se integrará en la plataforma que tu empresa ya está construyendo: una API en el backend y una interfaz web desde la que el equipo pueda cargar el fichero, consultar el resumen y exportar los resultados.

> **Nota de tu responsable técnico (Nicolás Park, CTO):**  
> _"Empieza por el script — necesitamos confirmar que la lógica de validación y el cálculo de métricas son correctos antes de construir nada encima. Cuando el script funcione y los números cuadren con los valores esperados del BRIEFING, pásalo a la API y monta la interfaz. El objetivo final es que cualquier persona del departamento pueda subir el fichero desde el navegador, ver el resumen en pantalla y descargarlo en CSV sin tocar la terminal."_

### ¿Qué es un registro incompleto o corrupto?

Los datos reales siempre tienen problemas. Para este proyecto, un registro se considera inválido si le falta al menos uno de los campos obligatorios definidos en tu BRIEFING, o si contiene un valor en un campo que no está dentro del conjunto de valores permitidos (estados y categorías). La lógica debe detectarlos, contarlos y excluirlos del análisis principal — pero nunca ignorarlos en silencio.

🔀 **PR aprobado → haz merge a main.** Si no, la funcionalidad no se despliega y tu siguiente rama parte de código desactualizado, lo que acaba en conflictos de merge.

---

## 🌱 Cómo Empezar el Proyecto

* Trabaja en el monorepo de Brasaland (`ai-engineering-company-project-lorenzo-g-counahan`). Si aún no lo tienes configurado, asegúrate de tener acceso y clónalo localmente.
* Lee tu fichero `Context.md` antes de escribir ninguna línea de código. Define la estructura del CSV, los campos obligatorios, los valores válidos y los resultados esperados.
* Trabaja dentro de las carpetas correspondientes del monorepo (ver sección de entrega).
* No hay *starter code*. El proyecto parte de cero.

---

## 💻 Qué Debes Hacer

### Fase 1 — Script de análisis (`analyze.py`)

- [ ] Crea el script principal (`analyze.py`) que acepte como argumento la ruta al fichero CSV: `python analyze.py incidents-brasaland.csv`.
- [ ] El script debe cargar y leer el fichero (con lectura nativa: módulo `csv` de Python).
- [ ] Detecta y contabiliza los registros inválidos. Detalla cuántos hay y por qué tipo de problema (campo faltante, valor fuera de rango, etc.).
- [ ] Calcula las siguientes métricas sobre los **registros válidos**:
  - [ ] Cantidad total de elementos procesados (válidos e inválidos por separado).
  - [ ] Totalización por categoría de incidencia (`CUSTOMER_COMPLAINT`, `EQUIPMENT`, `SUPPLY`, `FOOD_QUALITY`, `STAFF`).
  - [ ] Totalización por estado (`OPEN`, `CLOSED`, `DISCARDED`).
  - [ ] Índice de satisfacción medio en los casos con estado `CLOSED` que tengan puntuación registrada (escala 1–5).
  - [ ] Desglose del índice de satisfacción por puntuación individual (cuántos casos tienen score 1, 2, 3, 4, 5).
- [ ] Imprime el resumen por consola en un formato legible: usa separadores, etiquetas claras y alineación (ver formato esperado en `Context.md`).
- [ ] Al final de la ejecución, pregunta al usuario: `¿Deseas exportar los resultados a CSV? [y / n]`. Si elige `y`, guarda los resultados en `incidents_analysis_results.csv` (una fila por métrica).
- [ ] Verifica que los resultados coinciden exactamente con los valores esperados de tu `Context.md`.

### Fase 2 — Integración en la plataforma

Una vez validada la lógica del script, extrae esa misma lógica a servicios reutilizables e intégrala en el sistema.

#### Backend (`backend/api`)

- [ ] Crea un endpoint `POST /api/incidents/analyze` que acepte un fichero CSV como `multipart/form-data`.
- [ ] El endpoint debe ejecutar la misma lógica de validación y análisis que el script y devolver el resumen en JSON.
- [ ] Crea un endpoint `GET /api/incidents/results/export` que devuelva el último análisis en formato CSV descargable.
- [ ] Los errores (fichero vacío, formato incorrecto, registros inválidos) deben devolver respuestas HTTP apropiadas con mensaje descriptivo.

#### Frontend (`frontend/app`)

- [ ] Crea una página de análisis de incidencias accesible desde la navegación principal.
- [ ] Incluye un componente de carga de fichero (drag & drop o selector) que envíe el CSV al endpoint de la API.
- [ ] Muestra el resumen de resultados en pantalla: métricas generales, desglose por categoría, desglose por estado e índice de satisfacción.
- [ ] Incluye un botón para descargar los resultados en CSV.
- [ ] Informa al usuario si el fichero contiene registros inválidos y cuántos son de cada tipo.

> ⚠️ **IMPORTANTE:** Los nombres de campos, categorías, estados y valores esperados en tu implementación deben **coincidir exactamente con** lo especificado en tu `Context.md`. Una implementación genérica que ignore el contexto de tu empresa no será aceptada.

---

## ✅ Qué vamos a evaluar

### Script

- [ ] Acepta la ruta al CSV como argumento y funciona sin modificar el código.
- [ ] Detecta, clasifica y muestra los registros inválidos con su tipo de problema.
- [ ] Las cinco métricas requeridas aparecen en la salida de consola con formato legible.
- [ ] La exportación a CSV funciona y produce un fichero bien estructurado.
- [ ] Los resultados coinciden exactamente con los valores esperados del `Context.md`.

### Backend

- [ ] El endpoint de análisis acepta el CSV, lo procesa y devuelve el resumen en JSON.
- [ ] El endpoint de exportación devuelve un CSV descargable correctamente formateado.
- [ ] Los errores de entrada devuelven códigos HTTP apropiados.

### Frontend

- [ ] El fichero puede cargarse desde la interfaz sin usar la terminal.
- [ ] El resumen se muestra en pantalla de forma clara e interpretable.
- [ ] El botón de exportación descarga el CSV de resultados.
- [ ] Los registros inválidos se comunican al usuario de forma comprensible.

### Transversal

- [ ] La lógica de análisis y validación es la misma en el script y en la API — no está duplicada sino extraída a funciones o módulos compartidos.
- [ ] El código está organizado según la estructura de carpetas del proyecto.

---

## 📦 Cómo entregar este proyecto

El proyecto debe estar organizado en la siguiente forma dentro del monorepo:

```text
uis/IncidentsAnalyzer/
├── backend/
│   ├── analyze.py              ← script de análisis (Fase 1)
│   ├── requirements.txt         ← dependencias Python
│   ├── src/
│   │   ├── validator.py        ← lógica de validación
│   │   ├── analyzer.py         ← lógica de análisis
│   │   └── exporter.py         ← exportación a CSV
│   └── ...
│
├── frontend/
│   ├── components/
│   │   ├── IncidentUploader.jsx  ← componente de carga
│   │   └── AnalysisResults.jsx   ← componente de resultados
│   ├── pages/
│   │   └── analysis.jsx          ← página de análisis
│   └── ...
│
├── data/
│   └── raw/incidents-brasaland.csv  ← fichero de prueba
│
├── BRIEFING.md                 ← este documento
├── Context.md                  ← especificaciones del proyecto
└── README.md                   ← instrucciones de uso
```

1. Implementa la Fase 1 (script) completamente y verifica que los números cuadren.
2. Haz commit con mensaje descriptivo: `feat: Add incident analysis script`
3. Implementa la Fase 2 (backend + frontend).
4. Haz push de tu rama y abre un Pull Request al repositorio original.
5. Asegúrate de que el PR incluye:
   * Una captura de pantalla del output de consola del script con el CSV de 100 filas.
   * Una captura de la interfaz web con un análisis cargado y visible en pantalla.
   * Logs de ejecución sin errores.

---

## 🎓 Objetivos de aprendizaje

Al completar este proyecto, habrás practicado:

- **Validación de datos:** Detectar y clasificar registros incompletos o inválidos.
- **Procesamiento de CSV:** Cargar, leer y analizar datos tabulares.
- **Análisis de datos:** Calcular métricas agregadas y de tendencia.
- **Backend:** Crear endpoints que procesen ficheros y devuelvan resultados.
- **Frontend:** Construir interfaces para cargar ficheros y visualizar resultados.
- **Reutilización de código:** Extraer lógica común entre script y API.
- **Testing:** Verificar que los resultados coinciden con valores esperados.

---

_Proyecto interno Brasaland Digital — 4Geeks Academy · AI Engineering Track_
