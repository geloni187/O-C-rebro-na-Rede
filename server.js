// 1. Importações
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");

// 2. Configurações do Servidor
const app = express();
app.use(express.json()); // Essencial para entender o que você envia no Insomnia
app.use(cors());

// 3. Configuração da IA
const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

// 4. ROTA DA API (Onde o Insomnia vai conectar)
app.post('/api/chat', async (req, res) => {
    try {
        const { pergunta } = req.body; // Pega a pergunta do JSON

        if (!pergunta) {
            return res.status(400).json({ erro: "Envie uma 'pergunta' no formato JSON." });
        }

        console.log(`📩 Pergunta recebida: ${pergunta}`);

        // Chama o modelo Gemini
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        
        // Mantendo sua Persona do Mestre Yoda
        const promptFinal = `Você é o Mestre Yoda. Responda à seguinte pergunta de forma curta e sábia: ${pergunta}`;
        
        const result = await model.generateContent(promptFinal);
        const respostaDaIA = result.response.text();

        // Retorna a resposta para o Insomnia/Postman
        return res.status(200).json({ 
            sucesso: true,
            resposta: respostaDaIA 
        });

    } catch (erro) {
        console.error("❌ Erro no servidor:", erro);
        return res.status(500).json({ erro: "Erro interno no servidor." });
    }
});

// DESAFIO EXTRA: Rota de Status (Teste rápido no navegador)
app.get('/api/status', (req, res) => {
    res.json({ status: "Servidor do Yoda Online!" });
});

// 5. Iniciar o Servidor
const PORTA = 3000;
app.listen(PORTA, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORTA}`);
    console.log(`📡 Rota POST pronta em: http://localhost:${PORTA}/api/chat`);
});