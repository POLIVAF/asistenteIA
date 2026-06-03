# TASKS.md

# Lista de Tareas (TODO)

## 🔴 Alta Prioridad
- [x] Diagnosticar fallos de llamadas de API (Gemini/Groq).
- [x] Corregir modelos deprecated y obsoletos en el backend (`ai_service.js`).
- [x] Desvincular el proveedor estático en `watcher.js`.
- [ ] Sanitizar los parámetros de la ruta `/apply-fix` en `chat_routes.js` para evitar vulnerabilidad de Path Traversal.
- [ ] Modificar el direccionamiento de la carpeta de estáticos `public` en `src/server.js` utilizando `path.join()`.

## 🟡 Media Prioridad
- [ ] Actualizar `"main"` entrypoint de `"index.js"` a `"src/server.js"` en `package.json`.
- [ ] Agregar retroalimentación amigable en la interfaz del chat para errores de límites de cuota (HTTP 429).
- [ ] Separar configuraciones sensibles y constantes mágicas de los archivos a variables en `.env`.

## 🟢 Baja Prioridad
- [ ] Estudiar migración de persistencia a SQLite usando un ORM como Sequelize.
- [ ] Configurar tests unitarios básicos para los controladores y endpoints de la API.
- [ ] Crear un archivo `Dockerfile` y configuración Docker Compose para el despliegue del agente de forma portable.
