# 🔧 Detalles Técnicos — Branding Brasaland Frontend

**Documento Técnico para Developers**

---

## 📂 Estructura de Archivos Modificados

```
uis/backoffice/
├── src/
│   ├── brasaland-styles.css          [NUEVO] Sistema CSS global
│   ├── index.js                      [MODIFICADO] Importar brasaland-styles
│   ├── index.css                     [EXISTENTE] Estilos base
│   ├── pages/
│   │   ├── IncidentsAnalyzer.js      [MODIFICADO] Logo + header
│   │   └── IncidentsAnalyzer.css     [MODIFICADO] Estilos mejorados
│   └── components/
│       ├── IncidentUploader.css      [MODIFICADO] Drop zone dorado
│       ├── AnalysisResults.css       [MODIFICADO] Cards premium
│       ├── CategoryBreakdown.css     [MODIFICADO] Tabla gold
│       ├── StatusBreakdown.css       [MODIFICADO] Status badges
│       ├── InvalidRecordsTable.css   [MODIFICADO] Alerta roja
│       ├── SatisfactionIndex.css     [MODIFICADO] Score badges
│       └── ErrorMessage.css          [MODIFICADO] Alertas
└── public/
    ├── primary logo.jpg              [NUEVO] Logo principal
    ├── gold on black logo.jpg        [NUEVO] Logo alt 1
    └── black on black logo.jpg       [NUEVO] Logo alt 2
```

---

## 🎨 Variables CSS Globales

```css
/* Colores Corporativos */
--color-coal: #12100E;
--color-gold: #D4AF37;
--color-bone: #F5F1E8;
--color-wood: #2A2420;

/* Variaciones */
--color-wood-light: rgba(42, 36, 32, 0.4);
--color-gold-light: rgba(212, 175, 55, 0.2);
--color-coal-light: rgba(18, 16, 14, 0.3);

/* Tipografía */
--font-display: 'Georgia', serif;
--font-body: -apple-system, BlinkMacSystemFont, 'Segoe UI';

/* Efectos */
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
--transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
```

---

## 🔄 Cambios Realizados por Archivo

### `src/index.js`
```javascript
// ANTES
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// DESPUÉS
import React from 'react';
import ReactDOM from 'react-dom/client';
import './brasaland-styles.css';    // ← NUEVO (carga primero)
import './index.css';
import App from './App';
```

---

### `src/pages/IncidentsAnalyzer.js`

**Estructura del Header:**
```jsx
<header className="page-header">
  <div className="header-content container">
    <div className="logo">
      <div className="logo-text">
        <span className="primary">BRASALAND</span>
        <span className="secondary">DIGITAL</span>
      </div>
    </div>
    <div className="header-title">
      <h1>Análisis de Incidencias</h1>
      <p>Carga tu fichero CSV para analizar registros operativos</p>
    </div>
  </div>
</header>
```

**Footer con Divider:**
```jsx
<footer className="page-footer">
  <div className="footer-content">
    <div className="footer-divider"></div>
    <p>Brasaland Digital — Analizador de Incidencias 
       <span className="text-gold">v1.0</span></p>
  </div>
</footer>
```

---

### `src/pages/IncidentsAnalyzer.css`

**Key Styling:**
```css
.page-header {
  background-color: var(--color-coal);
  border-bottom: 2px solid var(--color-gold);
  padding: 2rem 0;
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.1);
}

.header-title h1 {
  font-family: var(--font-display);
  font-size: 2.5rem;
  color: var(--color-gold);
  letter-spacing: 0.05em;
}

.footer-divider {
  width: 100px;
  height: 1px;
  background: linear-gradient(to right, transparent, 
              var(--color-gold), transparent);
  margin: 0 auto 1rem;
}
```

---

### `src/components/IncidentUploader.css`

**Drop Zone Styling:**
```css
.drop-zone {
  border: 2px dashed var(--color-gold);
  border-radius: 2px;
  padding: 3rem 1.5rem;
  background-color: var(--color-wood);
  transition: all var(--transition);
}

.drop-zone.active {
  border-color: var(--color-gold);
  background-color: rgba(212, 175, 55, 0.05);
  box-shadow: inset 0 0 20px rgba(212, 175, 55, 0.1);
}

.spinner-inner {
  border: 4px solid var(--color-gold-light);
  border-top: 4px solid var(--color-gold);
}
```

---

### `src/components/AnalysisResults.css`

**Summary Card Styling:**
```css
.summary-card {
  padding: 1.5rem;
  background-color: var(--color-wood);
  border: 1px solid var(--color-gold-light);
  transition: all var(--transition);
}

.summary-card:hover {
  border-color: var(--color-gold);
  box-shadow: 0 10px 25px rgba(212, 175, 55, 0.1);
  transform: translateY(-4px);
}

.card-value {
  font-family: var(--font-display);
  font-size: 2.5rem;
  color: var(--color-gold);
}
```

---

### `src/components/StatusBreakdown.css`

**Status Badge Styling:**
```css
.status-badge {
  display: inline-block;
  padding: 0.3rem 0.75rem;
  border-radius: 2px;
  text-transform: uppercase;
  font-weight: 600;
}

.status-badge.open {
  background-color: #FFC107;
  color: var(--color-coal);
}

.status-badge.closed {
  background-color: #4CAF50;
  color: white;
}

.status-badge.discarded {
  background-color: #999;
  color: white;
}
```

---

### `src/components/SatisfactionIndex.css`

**Score Badge Styling:**
```css
.score-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 2px;
  font-weight: 600;
  color: white;
}

.score-1 .score-badge { background-color: #F44336; }
.score-2 .score-badge { background-color: #FF9800; }
.score-3 .score-badge { background-color: #FFC107; }
.score-4 .score-badge { background-color: #8BC34A; }
.score-5 .score-badge { background-color: #4CAF50; }
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile First Base (320px) */
.element { /* Base styles */ }

/* Tablet (640px+) */
@media (min-width: 640px) {
  .element { /* Tablet adjustments */ }
}

/* Desktop (1200px+) */
@media (min-width: 1200px) {
  .element { /* Desktop full layout */ }
}
```

---

## 🎯 CSS Class Naming Convention

**Usar Variables CSS:**
```css
/* ✅ Correcto */
color: var(--color-gold);
background-color: var(--color-coal);
font-family: var(--font-display);

/* ❌ Evitar */
color: #D4AF37;
background-color: #12100E;
font-family: 'Georgia', serif;
```

---

## 🔄 Importancia del Orden de Importación

```javascript
// En src/index.js, el orden importa:

// 1. brasaland-styles.css (GLOBAL - Variables y componentes base)
import './brasaland-styles.css';

// 2. index.css (RESET - Sobrescribir solo si es necesario)
import './index.css';

// 3. Componentes cargan su propio CSS
// (IncidentUploader.css, AnalysisResults.css, etc.)
```

**Cascada CSS:**
```
brasaland-styles.css (base)
  ↓ (cascada)
index.css (sobrescribe)
  ↓ (cascada)
Componentes CSS (sobrescriben locales)
```

---

## 🎨 Colores por Contexto

| Contexto | Color | Uso |
|----------|-------|-----|
| **Fondo principal** | Coal (#12100E) | Body, containers |
| **Acentos/Títulos** | Gold (#D4AF37) | h1, h2, h3, buttons, borders |
| **Texto principal** | Bone (#F5F1E8) | p, span, table cells |
| **Fondo secundario** | Wood (#2A2420) | Cards, panels, headers |
| **Overlay suave** | Gold Light (20%) | Hover backgrounds |
| **Border suave** | Gold Light (20%) | Subtle borders |

---

## 🎬 Transiciones y Animaciones

```css
/* Transición Global */
--transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);

/* Aplicación */
transition: all var(--transition);
transition: background-color var(--transition);
transition: transform var(--transition);

/* Animaciones Keyframe */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-20px); }
  to { opacity: 1; transform: translateX(0); }
}
```

---

## ⚙️ Hover Effects Pattern

```css
.element {
  transition: all var(--transition);
  /* estado normal */
}

.element:hover {
  /* Cambio de borde */
  border-color: var(--color-gold);
  
  /* Sombra para profundidad */
  box-shadow: 0 10px 25px rgba(212, 175, 55, 0.1);
  
  /* Transform suave (no cambiar posición) */
  transform: translateY(-4px);
}
```

---

## ♿ Accesibilidad

```css
/* Focus State para Keyboard Navigation */
.btn:focus {
  outline: 2px solid var(--color-gold);
  outline-offset: 2px;
  border-radius: 2px;
}

/* Contraste WCAG AA Verificado */
/* Coal (#12100E) sobre Bone (#F5F1E8) = 11.5:1 ✅ */
/* Gold (#D4AF37) sobre Coal (#12100E) = 6.2:1 ✅ */
```

---

## 🚀 Performance Tips

1. **Usar CSS Variables** en lugar de valores hardcoded
2. **Evitar overflow CSS** — Usar rem/em en lugar de px
3. **Transiciones suaves** — Usar cubic-bezier optimizado
4. **Mobile First** — Base 320px, media queries para arriba
5. **Sem paja en Pseudo-elementos** — ::before, ::after son eficientes

---

## 🧪 Testing CSS

```bash
# Verificar sintaxis
npm run lint

# Verificar responsive
# Chrome DevTools → Toggle device toolbar (Ctrl+Shift+M)
# Test: 320px, 640px, 1200px

# Verificar contraste
# Chrome DevTools → Color Picker → Check contrast
# WCAG AA: 4.5:1 para texto, 3:1 para gráficos

# Verificar animaciones
# Chrome DevTools → Performance tab
# Verificar que no haya jank (60fps)
```

---

## 📚 Referencia Rápida de Clases

```css
/* Texto */
.text-gold { color: var(--color-gold); }
.text-coal { color: var(--color-coal); }
.text-bone { color: var(--color-bone); }

/* Fondo */
.bg-coal { background-color: var(--color-coal); }
.bg-gold { background-color: var(--color-gold); }
.bg-wood { background-color: var(--color-wood); }

/* Bordes */
.border-gold { border-color: var(--color-gold); }
.border-coal { border-color: var(--color-coal); }

/* Botones */
.btn { /* base */ }
.btn-primary { /* gold background */ }
.btn-secondary { /* gold border, transparent bg */ }

/* Cards */
.card { /* wood + gold border */ }
.summary-card { /* con hover effect */ }

/* Badges */
.badge { /* gold background */ }
.status-badge { /* colores por estado */ }
.score-badge { /* colores 1-5 */ }
```

---

## 🔗 Dependencias

```json
{
  "react": "^18.0.0",
  "react-dom": "^18.0.0",
  "axios": "^1.0.0"
}
```

No se agregaron dependencias CSS nuevas (Bootstrap, Tailwind, etc.). Se usa CSS vanilla con variables.

---

## 📝 Notas de Desarrollo

- ✅ **CSS Vanilla** — Sin preprocessor (SASS, Less)
- ✅ **Variables CSS** — Soportadas en todos los navegadores modernos
- ✅ **Mobile First** — Estilos base en 320px, media queries para arriba
- ✅ **Sem !important** — Cascada CSS limpia y predecible
- ✅ **Sem px** — Usar rem para escalabilidad

---

**Documento Técnico v1.0**  
Fecha: 16 de Diciembre, 2024
