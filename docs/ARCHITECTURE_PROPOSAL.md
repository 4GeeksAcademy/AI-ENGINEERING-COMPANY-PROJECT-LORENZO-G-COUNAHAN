# Propuesta de arquitectura del backend de Brasaland

**Estado:** propuesta de diseño para revisión. No implica que las funcionalidades descritas estén implementadas ni que las decisiones pendientes estén aprobadas.

## 1. Propósito y contexto

Brasaland opera 14 restaurantes propios en Colombia y Florida, con aproximadamente 115 empleados. Sus sistemas actuales incluyen POS diferentes por país, hojas de cálculo y procesos manuales. El proyecto busca construir herramientas digitales para operaciones, compras, dirección y, en etapas posteriores, fidelización, RR. HH. y formación.

Esta propuesta toma como base:

- `README.md`, que recomienda una API FastAPI centralizada y desaconseja dividir en microservicios al inicio.
- `CONTEXT.md`, que describe el negocio, sus áreas y problemas operativos.
- `memory-bank/PROJECT_MEMORY.md`, que registra el estado real del proyecto y distingue la demostración web existente de las capacidades futuras.
- `memory-bank/techContext.md`, que recoge las decisiones tecnológicas y restricciones vigentes.
- La documentación de `agents/`, cuyas reglas recomiendan no enviar PII a agentes, no asumir contratos de POS y no automatizar acciones externas sin controles.

El sitio público y el formulario Brasa Points existentes son una demostración estática. No tienen persistencia, backend ni envío real de datos. Por tanto, este documento describe una arquitectura propuesta, no funcionalidades entregadas.

## 2. Decisión arquitectónica recomendada

Se recomienda un **monolito modular organizado por dominios, con separación en capas dentro de cada dominio**.

- **Monolito:** una aplicación FastAPI desplegable como una unidad.
- **Modular:** cada área de negocio tiene un límite y responsabilidades identificables.
- **Organizado por dominio:** el código de ventas, inventario o proveedores se agrupa por capacidad de negocio.
- **En capas:** dentro de cada dominio se distinguen rutas HTTP, esquemas, reglas de negocio y persistencia.

La organización por dominios y la separación en capas no son excluyentes. La propuesta usa dominios para organizar el sistema y capas para ordenar la implementación interna de cada dominio.

### Justificación para Brasaland

Esta opción encaja con la situación conocida:

1. El proyecto necesita una API central para distintos dominios, pero el repositorio recomienda expresamente evitar microservicios al principio.
2. El equipo debe poder entregar capacidades por etapas sin operar numerosos servicios.
3. Los contratos de POS y proveedores aún no están documentados, por lo que es prematuro separar integraciones en servicios autónomos.
4. Una estructura por dominio ayuda a identificar responsables, permisos y reglas de negocio.
5. Los límites modulares permiten revisar una futura extracción de servicios cuando exista una necesidad medible, sin asumir desde ahora su coste operativo.

La arquitectura propuesta debe mantenerse sencilla: no se deberían crear interfaces, capas o módulos vacíos solo por seguir un patrón. La estructura debe aportar claridad y facilitar pruebas.

## 3. Comparación con otros patrones y estilos

| Enfoque | Ventajas | Desventajas o riesgos | Evaluación para Brasaland |
|---|---|---|---|
| **MVC** | Es conocido y separa modelos, vistas y controladores. Puede ser cómodo en aplicaciones web tradicionales. | En una API, la “vista” no siempre tiene correspondencia directa. Organizar todo solo por tipo de archivo puede dispersar la lógica de un mismo dominio en muchas carpetas. | Puede servir como patrón interno, pero no sería el criterio principal para organizar el backend. |
| **Arquitectura en capas** | Separa presentación, negocio y persistencia. Facilita probar reglas sin depender de HTTP o de la base de datos. | Si solo se aplica globalmente, puede producir carpetas muy grandes —por ejemplo, un `services/` con toda la lógica— que mezclen áreas de negocio diferentes. | Se recomienda dentro de cada dominio, no como única organización de todo el proyecto. |
| **Monolito modular por dominios** | Un despliegue inicial sencillo; los límites de negocio son visibles; permite evolucionar módulos sin operar servicios separados desde el primer día. | Si no se respetan los límites, puede convertirse en un monolito acoplado donde cualquier módulo accede libremente a los detalles de otros. | **Opción recomendada** para la fase actual, por el tamaño del proyecto, el equipo y las decisiones ya documentadas. |
| **Arquitectura hexagonal (puertos y adaptadores)** | Aísla la lógica de negocio de HTTP, bases de datos y proveedores externos. Puede facilitar sustituir integraciones. | Una implementación completa desde el inicio puede introducir abstracciones innecesarias y aumentar el número de conceptos que mantener. | Aplicar el principio de aislamiento donde sea útil, especialmente en integraciones POS y servicios externos. No imponer una implementación completa a todos los módulos sin necesidad. |
| **Microservicios** | Permiten desplegar y escalar servicios de manera independiente cuando hay necesidades, equipos o ciclos de cambio realmente distintos. | Aumentan la carga de despliegues, observabilidad, contratos de red y consistencia entre servicios. Las operaciones que cruzan dominios requieren coordinación adicional. | No recomendados como punto de partida: no hay evidencia de una necesidad de escalado o despliegue independiente y la documentación del proyecto favorece la API centralizada. |
| **Serverless** | Puede reducir la gestión de servidores y ajustarse bien a cargas variables o tareas event-driven de duración limitada. | No elimina la necesidad de diseñar dominio, seguridad y datos. Puede complicar tareas largas, conexiones persistentes, pruebas locales, observabilidad y dependencia del proveedor cloud. | No es un sustituto de la organización modular de la API. Podría evaluarse para tareas puntuales, si aparece un caso de uso concreto. |

**Conclusión:** la propuesta adopta un monolito modular por dominios y usa capas internas. No se plantea como “MVC puro”, arquitectura hexagonal completa, microservicios o serverless. Es un equilibrio entre límites claros y complejidad operativa razonable para las condiciones documentadas.

## 4. Estructura estándar propuesta

La ubicación propuesta es `services/api/`, siguiendo la responsabilidad asignada a `services/` en el README raíz.

```text
services/
└── api/
    ├── pyproject.toml
    ├── uv.lock
    ├── README.md
    ├── alembic.ini
    ├── migrations/
    │   ├── env.py
    │   └── versions/
    ├── app/
    │   ├── __init__.py
    │   ├── main.py
    │   ├── api/
    │   │   ├── __init__.py
    │   │   └── router.py
    │   ├── core/
    │   │   ├── __init__.py
    │   │   ├── config.py
    │   │   ├── security.py
    │   │   ├── errors.py
    │   │   └── logging.py
    │   ├── db/
    │   │   ├── __init__.py
    │   │   ├── session.py
    │   │   └── base.py
    │   ├── integrations/
    │   │   ├── pos/
    │   │   └── external_services/
    │   └── modules/
    │       ├── identity/
    │       │   ├── router.py
    │       │   ├── schemas.py
    │       │   ├── models.py
    │       │   ├── service.py
    │       │   └── dependencies.py
    │       ├── locations/
    │       │   ├── router.py
    │       │   ├── schemas.py
    │       │   ├── models.py
    │       │   ├── service.py
    │       │   └── repository.py
    │       ├── sales/
    │       │   ├── router.py
    │       │   ├── schemas.py
    │       │   ├── models.py
    │       │   ├── service.py
    │       │   └── repository.py
    │       ├── inventory/
    │       ├── suppliers/
    │       ├── menu/
    │       ├── reports/
    │       ├── loyalty/
    │       ├── hr/
    │       └── training/
    └── tests/
        ├── conftest.py
        ├── unit/
        └── integration/
```

Los módulos de la estructura representan dominios posibles. La primera entrega debe incluir solo los módulos aprobados para su alcance; no es necesario crear carpetas vacías para todos.

### Criterios de separación

- **`main.py`:** compone la aplicación, configura middleware y registra el router general. No contiene reglas de negocio.
- **`app/api/router.py`:** reúne los routers de los dominios y centraliza el prefijo de versión de la API.
- **`core/`:** configuración transversal, seguridad, errores y logging. No debe convertirse en un lugar genérico para reglas específicas de ventas o compras.
- **`db/`:** conexión, sesiones y configuración común de persistencia. Las consultas específicas pertenecen a los módulos de dominio.
- **`modules/<dominio>/`:** agrupa el código relacionado con una capacidad de negocio:
  - `router.py`: endpoints y su integración HTTP.
  - `schemas.py`: contratos de entrada y salida de la API.
  - `models.py`: modelos de persistencia.
  - `service.py`: reglas de negocio y casos de uso.
  - `repository.py`: acceso a datos, cuando esta separación aporte claridad o facilite las pruebas.
  - `dependencies.py`: dependencias propias del módulo, cuando proceda.
- **`integrations/`:** adaptadores para POS y servicios externos. Deben traducir formatos externos al modelo interno para evitar que el resto de la aplicación dependa de detalles de cada proveedor.
- **`migrations/`:** cambios versionados del esquema de base de datos.
- **`tests/`:** pruebas unitarias y de integración.

No todos los dominios necesitan un `repository.py` independiente. Evitar archivos y abstracciones sin una utilidad clara.

## 5. Dominios y endpoints propuestos

Los nombres y rutas siguientes son ejemplos de diseño, no contratos aprobados. Se recomienda un prefijo versionado, como `/api/v1`, para gestionar cambios incompatibles de manera explícita.

| Dominio | Ejemplos de rutas | Propósito |
|---|---|---|
| Identidad y acceso | `/api/v1/auth/me` | Consultar el contexto de la identidad autenticada. La solución de login está pendiente de decisión. |
| Ubicaciones | `/api/v1/locations`, `/api/v1/locations/{location_id}` | Consultar los restaurantes y atributos como país y zona horaria. |
| Ventas | `/api/v1/sales`, `/api/v1/sales/summary` | Consultar ventas por periodo, local y moneda. |
| Inventario | `/api/v1/inventory`, `/api/v1/inventory/movements` | Consultar existencias y registrar movimientos trazables. |
| Proveedores | `/api/v1/suppliers`, `/api/v1/suppliers/{supplier_id}/prices` | Consultar proveedores e historial de precios. |
| Pedidos de compra | `/api/v1/purchase-orders` | Crear, revisar o aprobar pedidos según los permisos y las políticas acordadas. |
| Menú | `/api/v1/menu/items` | Consultar catálogo y disponibilidad por mercado. |
| Informes | `/api/v1/reports/operations` | Exponer agregaciones autorizadas para paneles operativos. |

### Organización de routers

Cada dominio define su router. Un router general los incluye y la aplicación principal lo registra:

```text
app.main
└── app.api.router
    ├── identity.router
    ├── locations.router
    ├── sales.router
    ├── inventory.router
    ├── suppliers.router
    └── reports.router
```

### Convenciones de endpoints

- Usar nombres consistentes y representar recursos de forma predecible.
- Validar filtros, fechas, identificadores, moneda y paginación en la API.
- Aplicar autorización en cada operación y comprobar el acceso al recurso solicitado.
- Mantener contratos de respuesta estables y errores coherentes.
- No sumar COP y USD como si fueran la misma unidad. Una conversión requiere una política acordada, una fuente y una fecha de tasa.
- No prometer “tiempo real” hasta que se conozcan las capacidades y la frecuencia de actualización de cada POS.
- Separar las operaciones con efectos externos —como enviar una orden a un proveedor— de las consultas. Exigir autorización, auditoría y protección frente a solicitudes duplicadas.

## 6. Convenciones de FastAPI y origen

La estructura propuesta toma como referencia explícita la documentación oficial de FastAPI sobre **aplicaciones grandes y múltiples archivos**. La documentación muestra cómo utilizar `APIRouter`, separar módulos y montar routers desde una aplicación principal:

- FastAPI, **Bigger Applications — Multiple Files**:  
  <https://fastapi.tiangolo.com/tutorial/bigger-applications/>

También se consideran las convenciones documentadas por FastAPI para:

- Validación de datos: <https://fastapi.tiangolo.com/tutorial/body/>
- Inyección de dependencias: <https://fastapi.tiangolo.com/tutorial/dependencies/>
- Configuración y settings: <https://fastapi.tiangolo.com/advanced/settings/>
- CORS: <https://fastapi.tiangolo.com/tutorial/cors/>

La documentación oficial explica los mecanismos de FastAPI, pero **no prescribe esta estructura exacta de carpetas ni obliga a organizar el backend por dominios**. La organización por dominios y la separación interna en capas son decisiones de diseño propuestas para Brasaland.

## 7. Usuarios, permisos y restricciones

El rol indica qué tareas puede realizar una persona; además, se debe limitar el **alcance** de sus permisos, por ejemplo, a uno o varios restaurantes. La API debe validar cada acceso. Ocultar controles en Next.js no es una medida de seguridad suficiente.

| Rol | Funcionalidades propuestas | Restricciones |
|---|---|---|
| **CEO / Dirección — Mariana** | Consultar indicadores consolidados, comparar mercados y revisar informes ejecutivos. | No requiere acceso por defecto a expedientes de RR. HH., datos personales de clientes ni permisos para modificar operaciones. |
| **CTO / Administrador técnico — Nicolás** | Administrar identidades, roles y configuración; consultar estado técnico y auditoría. | El rol administrativo no debe implicar acceso indiscriminado a PII. Accesos excepcionales a datos sensibles deben estar justificados y auditados. |
| **Dirección de Operaciones — Felipe** | Consultar ventas, alertas, inventario y desempeño; gestionar información operativa según sus atribuciones. | Sin acceso a expedientes de RR. HH. ni al CRM individual, salvo una necesidad aprobada. |
| **Compras y Proveedores — Lucía** | Gestionar proveedores, precios, compras y pedidos; consultar necesidades de abastecimiento autorizadas. | Sin acceso a perfiles de clientes ni datos de RR. HH. Los pedidos que comprometan financieramente a la empresa requieren una política de aprobación. |
| **Marketing — Camila** | Gestionar campañas y consultar métricas de fidelización cuando Brasa Points esté conectado al backend. | Acceso a datos de clientes limitado al propósito y consentimiento aplicables. Evitar exportaciones generales de PII. |
| **RR. HH. — Ashley** | Gestionar empleados, ausencias, onboarding y métricas de personas. | Los datos laborales son confidenciales y no deben ser visibles para roles ajenos sin necesidad aprobada. |
| **Formación y Calidad — Jake** | Mantener recetas, estándares, materiales y actualizaciones de formación. | Sin acceso a información financiera, de clientes o de RR. HH. que no sea necesaria para su labor. |
| **Gerente de restaurante** | Consultar y registrar información operativa de su local, como inventario, mermas e incidencias. | Acceso limitado a los restaurantes asignados; no puede consultar datos detallados de otros locales. |
| **Personal de restaurante** | Consultar recetas, procedimientos y formación; registrar datos operativos si el proceso lo permite. | Permisos mínimos; sin acceso a costes, informes ejecutivos, datos de clientes o expedientes de otros empleados. |
| **Cliente Brasa Points** | Registrarse, gestionar su perfil y consultar puntos cuando el programa tenga persistencia real. | Solo puede consultar o cambiar sus propios datos. El formulario público no debe permitir acceder a perfiles ajenos. |
| **Proceso de integración o agente** | Ejecutar una tarea limitada mediante una identidad técnica y credenciales propias. | No compartir credenciales humanas ni disponer de acceso general. Los agentes no deben recibir PII o información financiera sensible. |

### Principios de autorización

- Combinar roles con límites de alcance por restaurante, país o recurso. RBAC sin alcance no es suficiente para proteger los datos de los locales.
- Autorizar en FastAPI cada operación; no confiar en las rutas protegidas o la visibilidad de componentes del frontend.
- Asignar permisos mínimos y preferir lectura cuando no se necesite escritura.
- Auditar operaciones sensibles, como cambios de permisos, ajustes de inventario y aprobaciones de pedidos.
- Mantener identidades individuales para personas y credenciales independientes para procesos.

## 8. Coexistencia de Next.js y FastAPI

### Aplicaciones separadas

Next.js y FastAPI deben tratarse como aplicaciones independientes, aunque se mantengan en el mismo monorepo:

- Next.js se ubica en una aplicación frontend bajo `uis/`.
- FastAPI se ubica en `services/api/`.
- Cada aplicación mantiene sus dependencias, configuración y ciclo de ejecución.
- Se comunican por HTTP mediante contratos documentados; Next.js no debe importar el código interno de FastAPI.

Un monorepo facilita coordinar cambios y documentación, pero no obliga a desplegar ambos sistemas juntos. La separación en repositorios puede reconsiderarse si cambian los permisos, la propiedad de los equipos o los ciclos de publicación.

### Comunicación por API

- Next.js consume los endpoints HTTP de FastAPI.
- OpenAPI sirve para documentar contratos y podría usarse para generar un cliente o tipos TypeScript si se acuerda un flujo de generación.
- Los tipos del frontend deben corresponder al contrato efectivo, no a una definición paralela que se mantenga manualmente sin verificación.
- Debe decidirse qué llamadas se hacen desde el servidor de Next.js y cuáles desde el navegador.

### CORS

CORS controla si un navegador permite solicitudes a una API de otro origen. Si el navegador llama directamente a FastAPI desde un dominio distinto, la API debe permitir el origen concreto de Next.js.

- Configurar los dominios permitidos por entorno; no abrir todos los orígenes en producción.
- CORS no autentica usuarios ni sustituye la autorización del backend.
- Si se usan cookies o credenciales, definir explícitamente los orígenes, credenciales y políticas de cookies.
- Las llamadas desde el servidor de Next.js a FastAPI no están sujetas a la política CORS del navegador; las llamadas directas desde el navegador sí pueden estarlo.

### Variables de entorno y secretos

- Next.js necesita conocer la URL base de la API. Esta URL no es necesariamente secreta.
- FastAPI necesita su propia configuración de servidor, base de datos y credenciales de servicios.
- Las variables destinadas al navegador deben tratarse como públicas. No colocar secretos en variables que Next.js exponga al cliente.
- Mantener secretos fuera de Git y suministrarlos mediante configuración segura del entorno de ejecución.
- Separar configuración local, pruebas y producción.
- Un archivo de ejemplo documental puede explicar los nombres de variables, pero nunca debe incluir valores reales de credenciales.

## 9. Persistencia, moneda y datos

### Base de datos

PostgreSQL es la opción recomendada para los datos transaccionales, como ventas, existencias, movimientos y pedidos. Esos datos se relacionan y algunas operaciones necesitan consistencia transaccional.

Los cambios relevantes deben conservar suficiente trazabilidad para saber qué se cambió, quién lo hizo y cuándo.

### Moneda y zonas horarias

- Cada importe debe llevar una moneda explícita, como COP o USD.
- No se deben sumar monedas diferentes en un mismo total sin conversión explícita.
- Una conversión debe definir fuente de tasa, momento de aplicación y regla de redondeo.
- Se debe preservar la zona horaria del restaurante al almacenar e interpretar fechas y horas.

### Sistemas externos

Los contratos de POS, proveedores y servicios externos no están documentados. Antes de comprometer una integración hay que conocer formatos, autenticación, frecuencia, reglas de error y garantías de entrega. Los adaptadores de `integrations/` evitan extender esos detalles externos al resto del dominio.

## 10. Alcance inicial sugerido

Una primera fase acotada podría priorizar:

1. Identidad y autorización del personal.
2. Catálogo de ubicaciones con país, moneda y zona horaria.
3. Ingreso de ventas mediante una fuente de datos acordada con los responsables de POS.
4. Consultas operativas por local, periodo y moneda.
5. Inventario básico y movimientos trazables, si hay datos fiables.

Proveedores, pedidos con aprobación, fidelización real, RR. HH., formación, agentes y automatizaciones pueden incorporarse en fases posteriores, una vez definidos responsables, reglas y datos.

## 11. Riesgos y puntos de atención

| Riesgo | Consecuencia posible | Medida de prevención |
|---|---|---|
| **Los módulos no respetan límites de dominio** | La lógica se mezcla y cambios en un área rompen otras. | Mantener routers y reglas de negocio dentro de su dominio y revisar dependencias entre módulos. |
| **La autorización vive solo en el frontend** | Un usuario puede llamar directamente a la API y acceder a recursos no autorizados. | Validar permisos y alcance en cada endpoint de FastAPI. |
| **El rol de gerente no se limita por restaurante** | Un gerente puede ver o modificar datos de otros locales. | Comprobar que el usuario tiene acceso al local de cada recurso solicitado. |
| **Se mezclan COP y USD** | Los informes presentan totales engañosos y conversiones no auditables. | Guardar moneda explícita y acordar fuente, fecha y política para conversiones. |
| **Se asumen capacidades de los POS** | Los modelos y flujos no se ajustan a los datos que las integraciones entregan. | Documentar contratos reales antes de diseñar la integración; no presentar datos retrasados como tiempo real. |
| **CORS queda abierto o se entiende como seguridad** | Se permite innecesariamente el acceso desde otros orígenes, o se omiten controles reales. | Configurar orígenes concretos y mantener autenticación y autorización independientes de CORS. |
| **Un secreto se incorpora a Git o al frontend** | Se exponen credenciales que permiten acceder a sistemas. | Mantener secretos en el entorno del servidor y revisar las variables públicas del frontend. |
| **Los contratos cambian sin coordinación entre equipos** | Next.js deja de interpretar respuestas de FastAPI correctamente. | Documentar OpenAPI y acordar cambios incompatibles antes de publicar. |
| **Un agente genera o envía pedidos sin control** | Se crean compras duplicadas o no autorizadas. | Empezar con revisión humana, límites, auditoría e idempotencia antes de automatizar efectos externos. |
| **Se implementan demasiados dominios a la vez** | El equipo acumula requisitos incompletos, permisos confusos y entregas lentas. | Acordar alcance por fase y exigir responsables y reglas de negocio para cada dominio. |
| **No hay acuerdo entre departamentos sobre quién aprueba** | Operaciones, Compras y Tecnología pueden bloquearse o asumir responsabilidades distintas. | Acordar propietarios de datos y una matriz de responsabilidades para operaciones sensibles. |
| **La estructura se vuelve burocrática** | El equipo añade archivos y abstracciones sin utilidad, ralentizando cambios sencillos. | Crear solo las capas que aporten claridad, pruebas o desacoplamiento demostrable. |

## 12. Decisiones pendientes antes de implementar

1. ¿Qué proveedor de identidad usarán los empleados y cómo se gestionan altas, bajas y recuperación de acceso?
2. ¿Qué POS hay en cada país y qué datos proporcionan, con qué formato y frecuencia?
3. ¿Qué usuarios pueden aprobar pedidos y qué límites económicos aplican?
4. ¿Los gerentes pueden pertenecer a uno o varios restaurantes?
5. ¿El registro real de Brasa Points forma parte de la primera fase?
6. Si se habilita Brasa Points, ¿cuáles son los términos oficiales, el consentimiento, la política de retención y los procesos de solicitudes de clientes?
7. ¿Qué frescura de datos esperan los usuarios para cada informe?
8. ¿Qué sistema y entorno alojarán Next.js, FastAPI y PostgreSQL?

## 13. Resumen de decisiones recomendadas

| Decisión | Recomendación | Justificación |
|---|---|---|
| Organización del backend | Monolito modular por dominios, con capas internas | Claridad por área sin añadir despliegues distribuidos prematuramente. |
| Framework backend | FastAPI | Alineado con el stack propuesto y con contratos OpenAPI y validación de datos. |
| Frontend | Next.js separado de FastAPI | Ciclos y dependencias independientes; comunicación mediante API documentada. |
| Gestión del entorno Python | `uv` | Proyecto y bloqueo de dependencias gestionados junto a `pyproject.toml`. |
| Persistencia transaccional | PostgreSQL como opción recomendada | Adecuado para datos relacionados y operaciones que requieren consistencia. |
| Integraciones externas | Adaptadores por proveedor | Aíslan formatos y dependencias externas del dominio interno. |
| Seguridad | Autorización backend con rol y alcance por recurso | Evita depender de controles visuales del frontend y limita acceso por local. |
| Evolución arquitectónica | Extraer servicios solo ante una necesidad demostrable | Evita microservicios prematuros y mantiene abierta la evolución. |

> **Recomendación para revisión del CTO:** aprobar esta estructura como estándar de diseño, cerrar las decisiones pendientes de identidad y POS y limitar la primera fase a los dominios operativos con datos disponibles. Esta propuesta no declara aprobadas las decisiones pendientes ni describe funcionalidades ya implementadas.
