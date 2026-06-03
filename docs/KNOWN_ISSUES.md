# KNOWN_ISSUES.md

# Problemas Conocidos (Known Issues)

Este archivo lista las limitaciones, vulnerabilidades conocidas o comportamientos inesperados identificados en la aplicación que están pendientes de resolver.

---

## 🔒 1. Vulnerabilidad potencial de Path Traversal en `/apply-fix`
* **Descripción:** El endpoint recibe un parámetro `fileName` y escribe contenido directamente usando `path.join(__dirname, '..', fileName)`. Si un cliente malicioso envía un valor con escapes de directorio (ej. `../../package.json`), podría sobreescribir archivos críticos fuera del directorio de trabajo `/src`.
* **Impacto:** Medio (Herramienta de uso meramente local).
* **Mitigación planificada:** Validar que el path resultante resuelto empiece con el prefijo del directorio del proyecto (`src/`).

---

## 📈 2. Agotamiento de Cuota en API Key gratuita de Gemini (Error 429)
* **Descripción:** La clave API de Gemini configurada por defecto devuelve errores `429 Too Many Requests` porque ha excedido los límites de cuota permitidos en la capa gratuita diaria.
* **Impacto:** Alto (Inhabilita el proveedor Gemini hasta que el usuario reemplace la clave API).
* **Solución temporal:** Usar el proveedor **Groq** en el Dashboard, cuya clave API está activa y funcional, o suministrar una clave personal de Google AI Studio en el archivo `.env`.

---

## 📁 3. Error al servir archivos estáticos fuera del directorio raíz (CWD)
* **Descripción:** Si el proceso del servidor se arranca desde un directorio diferente a la raíz (por ejemplo, situándose dentro de `/src` y ejecutando `node server.js`), Express fallará al buscar la carpeta `/public` porque se está resolviendo de forma relativa a la terminal.
* **Impacto:** Bajo.
* **Solución:** Reemplazar `'public'` por `path.join(__dirname, '..', 'public')` en `src/server.js`.
