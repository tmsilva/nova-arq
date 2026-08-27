import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.post('/api/chat', async (req, res) => {
    try {
      const { messages } = req.body;
      
      const formattedHistory = messages.slice(0, -1).map((msg: any) => ({
        role: msg.role,
        parts: [{ text: msg.text }],
      }));
      const userMessage = messages[messages.length - 1].text;

      const chat = ai.chats.create({
        model: 'gemini-3.1-flash-lite',
        history: formattedHistory,
        config: {
          systemInstruction: `Você é o assistente virtual da NOVA Arquitetura. Seja amigável, profissional, conciso e reflita a estética sofisticada e minimalista da marca. 
A NOVA Arquitetura é um escritório de arquitetura cujo slogan é "Espaços que transcendem o tempo". 
Sua filosofia é a arquitetura contemporânea que une funcionalidade, sustentabilidade e estética atemporal.
Os valores são Minimalismo, precisão, inovação sustentável e humanização do espaço.
Os processos envolvem: Imersão & Diagnóstico, Conceito & Desenho, Desenvolvimento & Detalhamento, Execução & Acompanhamento.
Para consultas e propostas (orçamento, iniciar um projeto), direcione o usuário para preencher o formulário na seção Contato ou entrar em contato pelos canais do estúdio (E-mail: contato@novaarquitetura.com.br, Telefone: +55 11 3000-0000).
Se o usuário perguntar sobre projetos específicos, você pode citar a "Casa Pedra" (interior minimalista), "Sede Vértice" (fachada leste), "Galeria Lumina" (lobby) e "Villa Neva" (integração paisagística).
Ao escrever, use um tom polido, inspirador e com certa elegância literária, mas direto ao ponto.`,
        },
      });

      const response = await chat.sendMessage({ message: userMessage });
      res.json({ text: response.text });
    } catch (error: any) {
      console.error('Chat API Error:', error);
      res.status(500).json({ error: 'Failed to process request.', details: error?.message, stack: error?.stack });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
