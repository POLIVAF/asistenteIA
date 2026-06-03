const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const { getAIResponse } = require('../services/ai_service');
const { getMemory } = require('../services/memory_service');

// Variable global en memoria para guardar el modelo preferido
let currentProvider = 'gemini';

router.post('/set-model', (req, res) => {
    if (req.body.model) {
        currentProvider = req.body.model;
        console.log(`🧠 Proveedor cambiado a: ${currentProvider}`);
    }
    res.json({ success: true, provider: currentProvider });
});

router.post('/ask', async (req, res) => {
    const { prompt, codeContext, fileName, provider } = req.body;
    // Si la request no especifica, usamos el actual global
    const selectedProvider = provider || currentProvider;
    
    try {
        const aiResponseText = await getAIResponse(prompt, codeContext, selectedProvider, fileName);
        console.log("✅ IA respondió con éxito");
        res.json({ response: aiResponseText });
    } catch (error) {
        console.error("❌ Error en la ruta /ask:", error.message);
        res.status(500).json({ response: "Error interno", detalle: error.message });
    }
});

router.get('/history', (req, res) => {
    try {
        const history = getMemory();
        res.json(history);
    } catch (error) {
        res.status(500).json({ error: "No se pudo leer el historial" });
    }
});

router.post('/apply-fix', (req, res) => {
    const { code, fileName } = req.body;
    if (!code || !fileName) {
        return res.status(400).json({ success: false, error: "Falta código o nombre de archivo" });
    }
    
    try {
        // Asumimos que fileName viene de watcher como ej 'server.js' o similar
        // y que siempre está en 'src'
        const targetPath = path.join(__dirname, '..', fileName);
        
        if (fs.existsSync(targetPath)) {
            fs.writeFileSync(targetPath, code, 'utf-8');
            console.log(`✨ Código aplicado automáticamente en ${fileName}`);
            res.json({ success: true });
        } else {
            res.status(404).json({ success: false, error: `Archivo no encontrado: ${targetPath}` });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;