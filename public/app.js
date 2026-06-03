document.addEventListener('DOMContentLoaded', () => {
    const chatContainer = document.getElementById('chatContainer');
    const refreshBtn = document.getElementById('refreshBtn');
    const toggleHistoryBtn = document.getElementById('toggleHistoryBtn');
    const mainTitle = document.getElementById('mainTitle');
    
    const statusText = document.getElementById('statusText');
    const modelRadios = document.getElementsByName('model');
    
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const micBtn = document.getElementById('micBtn');

    let showingHistory = false;
    let autoRefreshInterval = null;

    // Configuración de marked para usar highlight.js
    marked.setOptions({
        highlight: function(code, lang) {
            const language = hljs.getLanguage(lang) ? lang : 'plaintext';
            return hljs.highlight(code, { language }).value;
        },
        langPrefix: 'hljs language-'
    });

    const setStatus = (msg, isError = false) => {
        statusText.textContent = msg;
        statusText.style.color = isError ? '#ef4444' : 'var(--text-secondary)';
    };

    const getSelectedModel = () => {
        let selected = 'gemini';
        modelRadios.forEach(r => {
            if (r.checked) selected = r.value;
        });
        return selected;
    };

    // --- RECONOCIMIENTO DE VOZ ---
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    let isRecording = false;

    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'es-ES'; // O el idioma de preferencia

        recognition.onstart = () => {
            isRecording = true;
            micBtn.classList.add('recording');
            chatInput.placeholder = "Escuchando...";
        };

        recognition.onresult = (event) => {
            let interimTranscript = '';
            let finalTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }
            
            if (finalTranscript) {
                chatInput.value += (chatInput.value ? ' ' : '') + finalTranscript;
            }
        };

        recognition.onerror = (event) => {
            console.error('Error de reconocimiento de voz:', event.error);
            setStatus(`Error de micrófono: ${event.error}`, true);
            stopRecording();
        };

        recognition.onend = () => {
            stopRecording();
        };
    } else {
        micBtn.style.display = 'none'; // Navegador no soportado
        console.warn("Speech Recognition API no está soportada en este navegador.");
    }

    const toggleRecording = () => {
        if (!recognition) return;
        if (isRecording) {
            stopRecording();
            recognition.stop();
        } else {
            recognition.start();
        }
    };

    const stopRecording = () => {
        isRecording = false;
        micBtn.classList.remove('recording');
        chatInput.placeholder = "Escribe tu consulta aquí...";
    };

    micBtn.addEventListener('click', toggleRecording);

    // --- LÓGICA DEL CHAT ---
    
    // Auto-ajustar altura del textarea
    chatInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });

    const sendChat = async () => {
        const text = chatInput.value.trim();
        if (!text) return;

        // Limpiar input y volver al modo "Conversación Actual" si estábamos en Historial
        chatInput.value = '';
        chatInput.style.height = 'auto';
        
        if (showingHistory) {
            toggleHistoryView(); // Vuelve a la vista normal
        }

        // Añadir mensaje del usuario visualmente de inmediato
        appendMessage(text, 'Usuario', new Date().toISOString(), true);
        
        // Loader para la IA
        const loaderId = 'loader-' + Date.now();
        appendLoader(loaderId);

        try {
            const response = await fetch('/api/ask', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt: text,
                    codeContext: "", // Vacio porque es chat general
                    fileName: "Chat UI",
                    provider: getSelectedModel()
                })
            });

            const data = await response.json();
            document.getElementById(loaderId)?.remove(); // Quitar loader
            
            if (response.ok) {
                appendMessage(data.response, 'Sugerencia de la IA', new Date().toISOString(), false);
            } else {
                throw new Error(data.error || 'Error del servidor');
            }
        } catch (error) {
            document.getElementById(loaderId)?.remove();
            setStatus(`Error: ${error.message}`, true);
        }
    };

    sendBtn.addEventListener('click', sendChat);
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendChat();
        }
    });

    // --- RENDERIZADO ---

    const applyFix = async (code, originalFileName) => {
        try {
            setStatus('Aplicando corrección...');
            const response = await fetch('/api/apply-fix', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code, fileName: originalFileName || 'src/server.js' })
            });
            
            const result = await response.json();
            if (result.success) {
                setStatus('¡Corrección aplicada con éxito!');
                setTimeout(() => setStatus('Listo.'), 3000);
            } else {
                throw new Error(result.error || 'Error desconocido');
            }
        } catch (error) {
            setStatus(`Error: ${error.message}`, true);
        }
    };

    const createMessageCard = (content, role, timestamp, isUser, fileName) => {
        const date = new Date(timestamp).toLocaleString();
        const card = document.createElement('div');
        card.className = 'message-card glass-panel';
        
        let headerRole = isUser ? 'Usuario' : 'Sugerencia de la IA';
        let badgeColor = isUser ? '' : 'background:rgba(16, 185, 129, 0.2); color:#6ee7b7;';

        let htmlContent = `
            <div class="message-header">
                <span class="prompt-badge" style="${badgeColor}">${headerRole}</span>
                <span class="timestamp">${date} ${fileName && fileName !== 'Chat UI' ? `(${fileName})` : ''}</span>
            </div>
            <div class="markdown-content">
                ${isUser ? `<p>${content}</p>` : marked.parse(content)}
            </div>
        `;
        card.innerHTML = htmlContent;

        if (!isUser) {
            // Buscar bloques de código para añadir el botón "Aplicar Corrección"
            const codeBlocks = card.querySelectorAll('pre code');
            codeBlocks.forEach(block => {
                const codeText = block.textContent;
                const wrapper = document.createElement('div');
                wrapper.className = 'code-wrapper';
                
                const applyBtn = document.createElement('button');
                applyBtn.className = 'btn success-btn';
                applyBtn.innerHTML = `
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                    Aplicar Código Automáticamente
                `;
                
                // Si el origen fue Chat UI, no sabemos a qué archivo aplicarlo fácilmente, 
                // pero si tiene nombre de archivo válido, lo aplicamos.
                applyBtn.onclick = () => applyFix(codeText, fileName);
                
                const pre = block.parentNode;
                pre.parentNode.insertBefore(wrapper, pre);
                wrapper.appendChild(pre);
                wrapper.appendChild(applyBtn);
            });
        }

        return card;
    };

    const appendMessage = (content, role, timestamp, isUser) => {
        const card = createMessageCard(content, role, timestamp, isUser, 'Chat UI');
        chatContainer.appendChild(card);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    };

    const appendLoader = (id) => {
        const loader = document.createElement('div');
        loader.id = id;
        loader.className = 'welcome-message';
        loader.innerHTML = '<p>Pensando...</p>';
        chatContainer.appendChild(loader);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    };

    // --- CARGA DE HISTORIAL ---
    const loadHistory = async () => {
        try {
            setStatus('Cargando...');
            const response = await fetch('/api/history');
            if (!response.ok) throw new Error('Error al cargar historial');
            const history = await response.json();
            
            chatContainer.innerHTML = ''; // Limpiar
            if (!history || history.length === 0) {
                chatContainer.innerHTML = '<div class="welcome-message"><h3>¡Hola! Soy tu asistente IA</h3><p>Puedes preguntarme lo que sea, o usar el micrófono.</p></div>';
                return;
            }

            // Mostrar todo en orden cronológico
            history.forEach(item => {
                // Primero el prompt
                chatContainer.appendChild(createMessageCard(item.prompt, 'Usuario', item.timestamp, true, item.fileName));
                // Luego la respuesta
                chatContainer.appendChild(createMessageCard(item.response, 'IA', item.timestamp, false, item.fileName));
            });
            
            chatContainer.scrollTop = chatContainer.scrollHeight;
            setStatus('Actualizado recientemente.');
        } catch (error) {
            setStatus(error.message, true);
        }
    };

    const toggleHistoryView = () => {
        showingHistory = !showingHistory;
        if (showingHistory) {
            mainTitle.textContent = "Historial Completo";
            toggleHistoryBtn.innerHTML = `
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                Volver al Chat
            `;
            // Detener auto-refresh si lo había
            if (autoRefreshInterval) clearInterval(autoRefreshInterval);
            loadHistory();
        } else {
            mainTitle.textContent = "Conversación Actual";
            toggleHistoryBtn.innerHTML = `
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                Ver Historial
            `;
            chatContainer.innerHTML = '<div class="welcome-message"><h3>¡Hola! Soy tu asistente IA</h3><p>Puedes preguntarme lo que sea, o usar el micrófono.</p></div>';
            // Empezar auto refresh para capturar cambios de watcher.js
            startWatcherMode();
        }
    };

    toggleHistoryBtn.addEventListener('click', toggleHistoryView);
    refreshBtn.addEventListener('click', () => {
        if (showingHistory) loadHistory();
        else setStatus('Modo chat activo. Pulsa "Ver Historial" para recargar todo.');
    });
    
    modelRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            fetch('/api/set-model', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ model: getSelectedModel() })
            }).catch(console.error);
        });
    });

    const startWatcherMode = () => {
        // En modo "Conversación Actual", podríamos hacer polling del historial 
        // y solo mostrar mensajes nuevos de forma inteligente.
        // Por ahora, lo mantenemos simple.
    };

    // Inicializar
    startWatcherMode();
});
