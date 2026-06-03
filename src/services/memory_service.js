const fs = require('fs');
const path = require('path');

const MEMORY_FILE = path.join(__dirname, '..', 'data', 'memory.json');

// Inicializar la base de datos de memoria si no existe
const initMemory = () => {
    const dataDir = path.dirname(MEMORY_FILE);
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(MEMORY_FILE)) {
        fs.writeFileSync(MEMORY_FILE, JSON.stringify([]));
    }
};

const getMemory = () => {
    initMemory();
    try {
        const rawData = fs.readFileSync(MEMORY_FILE, 'utf-8');
        return JSON.parse(rawData);
    } catch (error) {
        console.error("❌ Error leyendo memoria:", error.message);
        return [];
    }
};

const addMemory = (prompt, response, fileName) => {
    const history = getMemory();
    history.push({ 
        timestamp: new Date().toISOString(),
        prompt, 
        response,
        fileName
    });
    
    // Mantener solo los últimos 5 mensajes para no exceder el límite de tokens
    if (history.length > 5) {
        history.shift();
    }

    fs.writeFileSync(MEMORY_FILE, JSON.stringify(history, null, 2));
};

module.exports = {
    getMemory,
    addMemory
};
