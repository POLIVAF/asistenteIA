# PROJECT_MEMORY.md

# Proyecto

Agente de Inteligencia Artificial Full Stack desarrollado con JavaScript y Node.js.

**Objetivo:**
Construir un agente de IA modular capaz de interactuar con usuarios, ejecutar tareas, conectarse a APIs externas y evolucionar hacia una arquitectura profesional escalable.

---

# Estado Actual

## Tecnologías Detectadas

* **Runtime:** Node.js (v24.13.0 detectado en local).
* **Servidor backend:** Express.js (v5.2.1).
* **Cliente de IA:** `@google/generative-ai` (v0.24.1) y `groq-sdk` (v1.2.0).
* **Entorno de desarrollo:** Nodemon (v3.1.14), dotenv (v17.4.2), cors (v2.8.6).
* **Persistencia:** Archivo JSON local (`src/data/memory.json`).
* **Frontend:** HTML5 Canvas / Vanilla CSS / Vanilla Javascript (servidos estáticamente).

## Tecnologías Planificadas

* Base de datos persistente (SQLite/PostgreSQL/MongoDB).
* Sistema de Herramientas (Tools/Function Calling).
* Sistema de agentes especializados.
* Monitoreo y Logging avanzado.

---

# Objetivos del Proyecto

## Fase 1: Cimientos y Corrección (Completado)
* Inicializar correctamente el proyecto y dependencias.
* Diagnosticar y resolver errores de inicialización y APIs de IA.
* Estructurar el almacenamiento de memoria local.
* Crear documentación del sistema.

## Fase 2: Herramientas y Contexto (En curso)
* Robustecer el sistema de memoria a largo plazo.
* Implementar herramientas dinámicas (ej. leer/escribir archivos localmente con validaciones).
* Agregar soporte avanzado de configuración y variables de entorno dinámicas.

## Fase 3: Agentes Especializados
* Crear un router de intenciones para delegar a agentes expertos (QA, DevOps, Frontend).
* Integrar llamadas a APIs externas (búsquedas web, clima, etc.).

## Fase 4: Producción y Escalabilidad
* Persistencia avanzada (base de datos relacional o vectorizada).
* Dockerización y configuraciones de CI/CD.

---

# Cambios Realizados

## 2026-06-03

### Análisis y Corrección Inicial (Arquitectura & DevOps)
* **Corrección de Modelos de IA:**
  * Se identificó que la API de Gemini usaba un modelo no soportado (`gemini-2.5-flash`), reemplazándolo por el modelo estable `gemini-2.0-flash`.
  * Se identificó que Groq utilizaba el modelo descontinuado `llama3-70b-8192`, reemplazándolo por `llama-3.3-70b-versatile`.
* **Corrección del Watcher (`watcher.js`):**
  * Se removió el envío forzado del proveedor `gemini` para permitir que el backend elija dinámicamente el modelo según la selección del usuario en el Dashboard web.
* **Documentación del Proyecto:**
  * Se inició la estructura de documentación en `/docs`.

---

# Errores Detectados

## Error 001 (Solucionado)
* **Tipo:** Configuración / APIs de IA.
* **Descripción:** Los servicios de Gemini y Groq fallaban al realizar solicitudes debido a nombres de modelos incorrectos o deprecados.
* **Estado:** Solucionado.

## Error 002 (Advertencia de Cuota)
* **Tipo:** Límite de Proveedor.
* **Descripción:** La clave de API de Gemini (`GEMINI_API_KEY`) guardada en `.env` supera los límites de cuota gratuitos actuales (Error 429).
* **Solución:** El usuario debe configurar su propia clave válida. Mientras tanto, el proveedor de **Groq** se encuentra activo y completamente funcional.

---

# Archivos Críticos

* [package.json](file:///c:/Users/ARC/Downloads/freelance/asistente%20IA/ai-coding-assistant/package.json)
* [watcher.js](file:///c:/Users/ARC/Downloads/freelance/asistente%20IA/ai-coding-assistant/watcher.js)
* [server.js](file:///c:/Users/ARC/Downloads/freelance/asistente%20IA/ai-coding-assistant/src/server.js)
* [ai_service.js](file:///c:/Users/ARC/Downloads/freelance/asistente%20IA/ai-coding-assistant/src/services/ai_service.js)

---

# Instrucciones para la IA

Antes de modificar cualquier archivo:
1. Leer `/docs/PROJECT_MEMORY.md`.
2. Analizar dependencias afectadas en `package.json`.
3. Mantener compatibilidad con los sistemas modularizados (watcher, Express, services).
4. Documentar los cambios en el archivo [CHANGELOG.md](file:///c:/Users/ARC/Downloads/freelance/asistente%20IA/ai-coding-assistant/docs/CHANGELOG.md) y actualizar este archivo.
