const fs = require('fs');
const path = require('path');

const API_URL = 'http://127.0.0.1:3000/api/ask';
const DIR_TO_WATCH = path.join(__dirname, 'src');

console.log(`👀 Vigilando cambios en toda la carpeta: ${DIR_TO_WATCH}`);

let timeout = null;

// Función para extraer el comentario "// IA:" del archivo
const extractPrompt = (code) => {
    const lines = code.split('\n');
    for (const line of lines) {
        if (line.trim().startsWith('// IA:')) {
            return line.replace('// IA:', '').trim();
        }
    }
    return null;
};

// Observar la carpeta de manera recursiva
fs.watch(DIR_TO_WATCH, { recursive: true }, (eventType, filename) => {
    if (!filename || !filename.endsWith('.js')) return;

    const filePath = path.join(DIR_TO_WATCH, filename);

    // Evitamos disparos múltiples usando un debounce
    clearTimeout(timeout);
    timeout = setTimeout(async () => {
        try {
            if (!fs.existsSync(filePath)) return; // Si el archivo fue borrado

            const codeContent = fs.readFileSync(filePath, 'utf-8');
            
            // Buscar si el usuario escribió un prompt explícito
            const userPrompt = extractPrompt(codeContent);
            const finalPrompt = userPrompt 
                ? userPrompt 
                : `He modificado el archivo ${filename}. Por favor, revisa el código, señala posibles mejoras o errores.`;

            console.log(`\n💾 Cambio detectado en: ${filename}`);
            console.log(`🎯 Prompt detectado: "${finalPrompt}"`);
            console.log('🚀 Enviando contexto a la IA ahora...\n');
            
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt: finalPrompt,
                    codeContext: codeContent,
                    fileName: filename
                    // Se omite 'provider' para que el servidor use el proveedor seleccionado actualmente
                })
            });

            const data = await response.json();
            
            if (data && data.response) {
                console.log('🤖 Sugerencia de la IA:');
                console.log(data.response);
            } else {
                console.log('⚠️ La IA respondió, pero el formato es inesperado:');
                console.log(JSON.stringify(data, null, 2));
            }
            console.log('\n' + '-'.repeat(40));

        } catch (error) {
            console.error('❌ Error al procesar o conectar con el servidor:', error.message);
        }
    }, 2000); // 2 segundos de debounce
});