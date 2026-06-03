// src/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Importar rutas
const chatRoutes = require('./routes/chat_routes');

// Servir la interfaz web
app.use(express.static('public'));

app.use('/api', chatRoutes);

// ESTO ES LO QUE FALTA PARA QUE NO SE CIERRE:
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Servidor encendido y escuchando en http://localhost:${PORT}`);
});




//IA: FUNCIONA
