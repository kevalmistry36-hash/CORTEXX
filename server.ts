import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// LAZY INITIALIZE GEMINI CLIENT TO PREVENT STARTUP CRASHES IF KEY IS MISSING
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY is not defined. AI endpoints will run in simulated fallback mode.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || 'MOCK_KEY_FALLBACK',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// -------------------------------------------------------------
// AI ENDPOINTS (Server-Side proxying of Gemini API)
// -------------------------------------------------------------

// 1. CHAT ENDPOINT (Interactive assistant / translation / prompt generator)
app.post('/api/chat', async (req, res) => {
  const { message, systemInstruction } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Message is required.' });
  }

  try {
    const ai = getGeminiClient();
    
    // Check if we are in simulated fallback mode
    if (process.env.GEMINI_API_KEY) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: message,
        config: {
          systemInstruction: systemInstruction || 'You are the flagship AI tutor for Cortexx AI Institute. Keep answers premium, clear, structured, and geared toward practical skill-building.',
        }
      });
      res.json({ text: response.text });
    } else {
      // Simulate high-fidelity educational response
      setTimeout(() => {
        res.json({
          text: `[CORTEXX DEMO MODE] Thank you for asking. Here is a guided breakdown for your query:\n\n1. **Core Concept**: To master this tool or framework, first establish a stable testing environment.\n2. **Hands-On Lab**: Build a simple integration (such as an n8n webhook or Gemini prompt schema).\n3. **Cortexx Tip**: Focus on edge cases. When designing prompts, define strict negative boundaries to prevent model hallucination.\n\n*Configure your GEMINI_API_KEY secret in AI Studio to enable fully active, live AI models!*`
        });
      }, 800);
    }
  } catch (err: any) {
    console.error('Error in /api/chat:', err);
    res.status(500).json({ error: err.message || 'Error executing Gemini API model.' });
  }
});

// 2. DYNAMIC QUIZ GENERATOR SCHEMA (Generates real educational quizzes based on lesson topic)
app.post('/api/generate-quiz', async (req, res) => {
  const { topic } = req.body;
  if (!topic) {
    return res.status(400).json({ error: 'Topic is required.' });
  }

  try {
    const ai = getGeminiClient();
    
    if (process.env.GEMINI_API_KEY) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Generate a multiple choice quiz about the following topic to test a student's technical knowledge: ${topic}. Structure it with exactly 3 questions.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            description: 'List of 3 quiz questions.',
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Exactly 4 multiple choice choices.'
                },
                answerIndex: { type: Type.INTEGER, description: 'Index of correct answer (0 to 3)' },
                explanation: { type: Type.STRING, description: 'Brief expert explanation on why this is correct.' }
              },
              required: ['question', 'options', 'answerIndex', 'explanation']
            }
          }
        }
      });
      
      const quizData = JSON.parse(response.text || '[]');
      res.json(quizData);
    } else {
      // Return high-fidelity mock quiz
      setTimeout(() => {
        res.json([
          {
            question: `In modern prompt engineering for ${topic}, what is the main purpose of "Few-Shot" prompting?`,
            options: [
              'To increase temperature parameters',
              'To supply mock examples to guide response format',
              'To reduce API latency tokens',
              'To clear cached conversation logs'
            ],
            answerIndex: 1,
            explanation: 'Providing examples helps guide LLMs toward the correct format, constraints, and vocabulary style.'
          },
          {
            question: 'Which of the following describes the difference between low and high temperature values?',
            options: [
              'Low makes it creative; high makes it predictable',
              'High increases cost; low is free of charge',
              'Low is deterministic; high is creative and varied',
              'Temperature has no impact on text generation'
            ],
            answerIndex: 2,
            explanation: 'Lower temperature guides the model to select higher-probability words, making it deterministic and useful for code or legal drafts.'
          },
          {
            question: 'What is the absolute maximum token context window supported by Google Gemini 2.5/3.5 Pro models?',
            options: [
              '4,096 tokens',
              '100,000 tokens',
              'Up to 2 Million tokens',
              '500,000 tokens'
            ],
            answerIndex: 2,
            explanation: 'Google Gemini Pro features an industry-leading context window capable of swallowing up to 2 million tokens of multimodal data.'
          }
        ]);
      }, 500);
    }
  } catch (err: any) {
    console.error('Error generating quiz:', err);
    res.status(500).json({ error: err.message || 'Error invoking model response.' });
  }
});

// 3. EXPLAIN TOPIC / CODE SUMMARY ENDPOINT
app.post('/api/explain-topic', async (req, res) => {
  const { topic, context } = req.body;
  if (!topic) {
    return res.status(400).json({ error: 'Topic is required.' });
  }

  try {
    const ai = getGeminiClient();
    
    if (process.env.GEMINI_API_KEY) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Explain this topic clearly as an expert educator: "${topic}". Context details: "${context || 'No extra context'}". Use beautiful Markdown with sections, code examples, and action steps.`,
      });
      res.json({ markdown: response.text });
    } else {
      setTimeout(() => {
        res.json({
          markdown: `### Guided Explanation: ${topic}\n\nHere is an educational summary prepared by **Cortexx AI Assistant**:\n\n#### 1. Core Mechanics\nWhen implementing **${topic}**, you link inputs and weights through matrix parameters. Generative networks use multi-headed self-attention filters to contextualize individual words.\n\n#### 2. Practical Code Pattern\n\`\`\`typescript\n// Example of custom implementation\nconst cortexEngine = {\n  status: "initializing",\n  loadModel(modelName) {\n    console.log("Loading node: " + modelName);\n  }\n};\ncortexEngine.loadModel("gemini-3.5-flash");\n\`\`\`\n\n#### 3. Pro Tip\nAlways use low temperature settings (0.1 to 0.3) for coding tasks to maintain clean, valid syntactic outputs.\n\n*Configure your GEMINI_API_KEY in secrets to see real-time custom Gemini AI summaries!*`
        });
      }, 600);
    }
  } catch (err: any) {
    console.error('Error in /api/explain-topic:', err);
    res.status(500).json({ error: err.message });
  }
});

// 4. FLASHCARD GENERATOR
app.post('/api/generate-flashcards', async (req, res) => {
  const { topic } = req.body;
  try {
    const ai = getGeminiClient();
    if (process.env.GEMINI_API_KEY) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Create exactly 4 educational Q&A flashcards for the topic: ${topic || 'Generative AI'}. Each card must have a short "front" query and a clear "back" answer.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                front: { type: Type.STRING },
                back: { type: Type.STRING }
              },
              required: ['front', 'back']
            }
          }
        }
      });
      res.json(JSON.parse(response.text || '[]'));
    } else {
      res.json([
        { front: 'What does LLM stand for?', back: 'Large Language Model. A deep learning algorithm trained on massive datasets to understand and generate human text.' },
        { front: 'What is "Negative Prompting"?', back: 'A technique where you explicitly list concepts, colors, or objects that you do NOT want to appear in visual AI generations.' },
        { front: 'Explain n8n webhooks.', back: 'Webhooks are immediate triggers that listen for data sent from external services, launching automations instantly.' },
        { front: 'Define Multimodality.', back: 'The ability of an AI model to process multiple types of inputs simultaneously, such as reading images, listening to audio, and writing text.' }
      ]);
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------------------------------------------------
// VITE MIDDLEWARE SETUP
// -------------------------------------------------------------
async function startServer() {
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
    console.log(`Cortexx Full-Stack Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
