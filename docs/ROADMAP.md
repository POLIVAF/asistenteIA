# ROADMAP.md

# Ruta de Desarrollo (Roadmap)

Este documento detalla la planificación y la evolución del Agente de IA Full Stack.

---

## 🗺️ Fases del Proyecto

### Fase 1: Cimientos y Diagnóstico (Completado)
* **Objetivos:** Poner en marcha el proyecto, corregir errores que impiden la ejecución de llamadas a la API de IA, documentar la base y verificar dependencias.
* **Hitos:**
  * [x] Análisis completo de la arquitectura del proyecto.
  * [x] Corrección de modelos obsoletos de Groq (`llama3-70b-8192` ➔ `llama-3.3-70b-versatile`).
  * [x] Corrección de modelo inválido de Gemini (`gemini-2.5-flash` ➔ `gemini-2.0-flash`).
  * [x] Corrección de comunicación del Watcher (`watcher.js` ya no sobreescribe la configuración global de la IA).
  * [x] Inicialización del entorno de documentación.

---

### Fase 2: Robustez, Contexto y Seguridad (En Desarrollo)
* **Objetivos:** Mejorar la seguridad de la aplicación local, organizar mejor el comportamiento de los archivos estáticos y prevenir posibles bugs.
* **Tareas Pendientes:**
  * [ ] **Sanitización en la escritura:** Prevenir Path Traversal en el endpoint `/api/apply-fix` limitando la escritura a la carpeta `src/`.
  * [ ] **Robustez de CWD:** Cambiar el serving de archivos estáticos en `src/server.js` a una ruta absoluta usando `path.join(__dirname, '..', 'public')`.
  * [ ] **Actualización de package.json:** Corregir el campo `"main": "index.js"` por `"main": "src/server.js"`.
  * [ ] **UI Resiliente:** Añadir retroalimentación explícita en el Dashboard HTML si hay un error HTTP 429 (Cuota excedida de API Key).

---

### Fase 3: Herramientas y Agentes Especializados (Planificado)
* **Objetivos:** Habilitar al agente de IA para interactuar de forma autónoma con el entorno a través del uso de herramientas (Function Calling).
* **Tareas Pendientes:**
  * [ ] Definición del protocolo de herramientas (Tools).
  * [ ] Creación de herramientas básicas (buscar archivos, listar directorios, leer código, escribir parches).
  * [ ] Router de Agentes: Separar las lógicas de respuesta según la especialidad del prompt (QA, DevOps, Frontend, Backend).

---

### Fase 4: Producción y Persistencia Avanzada (Planificado)
* **Objetivos:** Mudar el proyecto desde una herramienta local de juguete a un sistema multiusuario escalable y robusto.
* **Tareas Pendientes:**
  * [ ] Reemplazar la memoria en archivo JSON por una base de datos embebida (ej. SQLite) o un motor de base de datos robusto (ej. PostgreSQL).
  * [ ] Añadir autenticación de usuarios.
  * [ ] Dockerizar la aplicación completa (`Dockerfile` + `docker-compose.yml`).
  * [ ] Setup de scripts para despliegue de Integración Continua (CI/CD).
