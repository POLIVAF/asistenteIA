# CHANGELOG.md

# Historial de Cambios

Todos los cambios notables en este proyecto serán documentados en este archivo.

---

## [1.0.1] - 2026-06-03

### 🛠️ Correcciones de Errores (Bug Fixes)
* **Modelos de IA actualizados:**
  * Reemplazado `gemini-2.5-flash` (inexistente/inestable) por el modelo oficial `gemini-2.0-flash` en `ai_service.js`.
  * Reemplazado `llama3-70b-8192` (descontinuado por Groq) por `llama-3.3-70b-versatile` en `ai_service.js`.
* **Watcher Flexible:**
  * Removida la declaración estática `provider: 'gemini'` de las llamadas de `watcher.js` hacia `/api/ask`. Esto permite respetar la selección del modelo del Dashboard en tiempo real.

### 📝 Documentación
* Creada la carpeta `/docs` con los siguientes archivos base:
  * [PROJECT_MEMORY.md](file:///c:/Users/ARC/Downloads/freelance/asistente%20IA/ai-coding-assistant/docs/PROJECT_MEMORY.md)
  * [ROADMAP.md](file:///c:/Users/ARC/Downloads/freelance/asistente%20IA/ai-coding-assistant/docs/ROADMAP.md)
  * [ARCHITECTURE.md](file:///c:/Users/ARC/Downloads/freelance/asistente%20IA/ai-coding-assistant/docs/ARCHITECTURE.md)
  * [CHANGELOG.md](file:///c:/Users/ARC/Downloads/freelance/asistente%20IA/ai-coding-assistant/docs/CHANGELOG.md) (este archivo)
  * [TASKS.md](file:///c:/Users/ARC/Downloads/freelance/asistente%20IA/ai-coding-assistant/docs/TASKS.md)
  * [KNOWN_ISSUES.md](file:///c:/Users/ARC/Downloads/freelance/asistente%20IA/ai-coding-assistant/docs/KNOWN_ISSUES.md)

---

## [1.0.0] - 2026-05-12

* Versión base inicial con soporte para Express, servicio de chat integrado con Gemini/Groq, persistencia en JSON local y script observador de cambios en código (`watcher.js`).
