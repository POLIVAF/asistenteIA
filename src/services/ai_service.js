require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");
const Groq = require("groq-sdk");
const { getMemory, addMemory } = require('./memory_service');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Inicializar Groq solo si hay API key (previene errores si el usuario no la tiene configurada)
let groq;
if (process.env.GROQ_API_KEY) {
    groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
}

const getAIResponse = async (prompt, codeContext, provider = 'gemini', fileName = 'desconocido.js') => {
    try {
        const history = getMemory();
        let historyText = "";
        if (history.length > 0) {
            historyText = "Historial reciente de la conversación:\n";
            history.forEach((msg, idx) => {
                historyText += `[Turno ${idx + 1}]\nUsuario: ${msg.prompt}\nIA: ${msg.response}\n\n`;
            });
        }

        let systemPrompt = `Eres un Desarrollador Senior Experto (10x Engineer) y asistente técnico.
Sé directo, técnico y conciso. Evita introducciones innecesarias.`;

        let contextPart = "";

        // Si la petición trae contexto de código (ej. desde el watcher o al pedir una corrección explícita)
        if (codeContext && codeContext.trim() !== "") {
            systemPrompt += `\nReglas estrictas para tu respuesta:
1. DEBES devolver SIEMPRE un único bloque de código markdown con la solución completa o parcial (según aplique). El bloque debe tener solo el código a reemplazar.
2. DEBES devolver SIEMPRE exactamente 3 puntos clave (bullet points) explicando qué mejoraste o qué debe tener en cuenta el usuario.`;
            contextPart = `Contexto del archivo ${fileName}:\n\`\`\`javascript\n${codeContext}\n\`\`\`\n\n`;
        }

        const fullPrompt = `${systemPrompt}\n\n${historyText}${contextPart}Pregunta o Instrucción: ${prompt}`;

        let responseText = "";

        if (provider === 'groq' && groq) {
            console.log("⚡ Usando Groq...");
            const chatCompletion = await groq.chat.completions.create({
                messages: [{ role: "user", content: fullPrompt }],
                model: "llama-3.3-70b-versatile", // Modelo recomendado de Groq (Llama 3.3 70B)
            });
            responseText = chatCompletion.choices[0]?.message?.content || "";
        } else {
            // Fallback a Gemini
            console.log("🌌 Usando Gemini...");
            const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
            const result = await model.generateContent(fullPrompt);
            responseText = await result.response.text();
        }
        
        // Guardar la interacción en la memoria, incluyendo el fileName
        addMemory(prompt, responseText, fileName);
        
        return responseText;
    } catch (error) {
        console.error("❌ ERROR EN AI_SERVICE:", error.message);
        throw error;
    }
};

module.exports = { getAIResponse };