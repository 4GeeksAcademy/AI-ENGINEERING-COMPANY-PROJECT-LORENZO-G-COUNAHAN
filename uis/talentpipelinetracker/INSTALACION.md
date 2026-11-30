# 🚀 Guía de Instalación — Talent Pipeline Tracker

## ⚡ Inicio Rápido (5 minutos)

### Paso 1: Navega a la carpeta
```bash
cd uis/talentpipelinetracker
```

### Paso 2: Instala dependencias
```bash
npm install
```

### Paso 3: Configura variables de entorno
```bash
# Crea .env.local en la raíz del proyecto
echo "NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1" > .env.local
```

### Paso 4: Inicia el servidor
```bash
npm run dev
```

### Paso 5: Abre en navegador
Accede a **http://localhost:3000**

---

## 🔍 Verificación

Una vez que el servidor esté corriendo:

1. **Listado:** Deberías ver una tabla con candidaturas
2. **Filtros:** Prueba filtrar por estado o etapa
3. **Búsqueda:** Busca por nombre o email
4. **Detalle:** Haz clic en un candidato para ver el detalle
5. **Cambiar estado:** Actualiza el estado desde el detalle

---

## 📋 Requisitos

| Requisito | Versión mínima |
| --- | --- |
| Node.js | 18.0.0 |
| npm | 10.0.0 |
| Navegador moderno | Chrome 90+, Firefox 88+, Safari 14+ |
| Conexión a internet | Requerida (API externa) |

---

## 🔧 Troubleshooting

### Error: `NEXT_PUBLIC_API_URL no está definido`

**Solución:** Verifica que `.env.local` existe en la raíz del proyecto (junto a `package.json`)

```bash
# Verifica el contenido
cat .env.local

# Si no existe, créalo:
echo "NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1" > .env.local
```

### Error: `Port 3000 is already in use`

**Solución:** El puerto 3000 está siendo usado por otra aplicación. Elige otro puerto:

```bash
npm run dev -- -p 3001
# El servidor estará en http://localhost:3001
```

### Build falla con errores TypeScript

**Solución:** Asegúrate de que Node.js está actualizado:

```bash
node --version  # Debe ser v18 o superior
npm install     # Reinstala dependencias
npm run build   # Reintenta el build
```

### No se cargan los datos de la API

**Solución:** Verifica la conexión a internet y que la API es accesible:

```bash
# En otra terminal, prueba la API directamente:
curl https://playground.4geeks.com/tracker/api/v1/records

# Deberías ver un JSON con candidaturas
```

---

## 📦 Dependencias Principales

```json
{
  "next": "16.4.6",
  "react": "19.0.0",
  "react-dom": "19.0.0",
  "typescript": "5.x",
  "tailwindcss": "4.x",
  "eslint": "9.x"
}
```

Todas instaladas automáticamente con `npm install`.

---

## 🛠️ Comandos Disponibles

```bash
# Desarrollo
npm run dev              # Inicia servidor con hot reload

# Producción
npm run build            # Compila para producción
npm start                # Inicia servidor producción

# Calidad
npm run lint             # Verifica linting (ESLint)
npm run lint:fix         # Corrige issues de linting automáticamente

# TypeScript
npm run typecheck        # Verifica tipos (tsc)
```

---

## 🌐 Estructura de Rutas

Una vez levantado el servidor:

| Ruta | Descripción |
| --- | --- |
| `http://localhost:3000/` | Listado de candidaturas |
| `http://localhost:3000/candidates/1` | Detalle del candidato con ID 1 |
| `http://localhost:3000/candidates/2` | Detalle del candidato con ID 2 |

Los IDs disponibles dependen de los registros en la API (100+).

---

## 💡 Próximos Pasos

1. **Verificación Manual:** Consulta `CHECKLIST_VERIFICACION_MANUAL.md`
2. **Documentación Técnica:** Lee `SPECS.md` para detalles arquitectónicos
3. **API Docs:** Visita https://playground.4geeks.com/tracker/api/v1/docs

---

## ✅ Validación Final

```bash
# 1. Verifica que todo está corriendo:
npm run dev

# 2. En otra terminal, verifica el build:
npm run build

# 3. Verifica linting:
npm run lint

# 4. Abre http://localhost:3000 en navegador
```

Si todos los pasos se ejecutan sin errores, **¡la instalación está completa!**

---

**Proyecto:** Talent Pipeline Tracker — Brasaland  
**Versión:** 1.0.0  
**Estado:** ✅ Listo para usar
