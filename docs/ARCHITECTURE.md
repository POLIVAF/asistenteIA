# ARCHITECTURE.md

# Arquitectura del Sistema

Este documento describe la estructura técnica, flujo de datos y decisiones arquitectónicas del Agente de IA.

---

## 🏗️ Estructura del Directorio

```text
ai-coding-assistant/
│
├── docs/                      # Documentación del proyecto (esta carpeta)
├── node_modules/              # Dependencias externas instaladas
├── public/                    # Archivos estáticos del frontend (HTML, CSS, JS)
│   ├── index.html             # Interfaz web principal
│   ├── style.css              # Estilos visuales premium (Dark Mode, Glassmorphism)
│   └── app.js                 # Lógica cliente y conexión con sockets/APIs
│
├── src/                       # Código fuente backend de la aplicación
│   ├── data/                  # Directorio para almacenamiento de datos planos
│   │   └── memory.json        # Base de datos de memoria JSON (conversaciones)
│   │
│   ├── routes/                # Controladores de enrutamiento
│   │   └── chat_routes.js     # Rutas de API (/ask, /apply-fix, /history, /set-model)
│   │
│   ├── services/              # Lógica de negocio y llamadas externas
│   │   ├── ai_service.js      # Integrador de APIs de IA (Gemini & Groq)
│   │   └── memory_service.js  # Gestor de persistencia de la conversación en archivos
│   │
│   └── server.js              # Inicializador del servidor Express
│
├── .env                       # Variables de entorno secretas (API Keys, Puertos)
├── .gitignore                 # Filtros de archivos para control de versiones
├── package.json               # Configuración e información de dependencias del proyecto
├── package-lock.json          # Árbol de dependencias bloqueado
└── watcher.js                 # Script independiente para observar cambios en el código local
```

---

## 🔄 Flujo de Trabajo y Datos

### 1. Interacción del Usuario en el Dashboard (Chat Manual)
```mermaid
graph TD
    A[Usuario en el Navegador] -->|Escribe mensaje / usa voz| B[public/app.js]
    B -->|POST a /api/ask| C[src/routes/chat_routes.js]
    C -->|Invoca| D[src/services/ai_service.js]
    D -->|Carga historial reciente| E[src/services/memory_service.js]
    D -->|Realiza llamada API| F[Proveedores de IA: Gemini / Groq]
    F -->|Retorna respuesta| D
    D -->|Guarda interacción| E
    D -->|Devuelve respuesta| C
    C -->|Retorna JSON| B
    B -->|Renderiza con Marked + Highlight.js| A
```

### 2. Monitoreo Automatizado de Código (Watcher)
1. El desarrollador guarda un archivo `.js` dentro de la carpeta `src/`.
2. El script `watcher.js` detecta el cambio, lee el archivo y extrae directivas especiales (ej. comentario `// IA: <instrucción>`).
3. Envía el contenido del archivo y la instrucción como contexto a la API local `/api/ask`.
4. La IA analiza el código y devuelve sugerencias que se muestran directamente en la consola de la terminal del Watcher y en el historial del Dashboard.
5. El desarrollador puede hacer clic en **"Aplicar Código Automáticamente"** en el Dashboard para sobreescribir el archivo original con los parches sugeridos a través de la ruta `/api/apply-fix`.
