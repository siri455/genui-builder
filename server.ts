import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { getFallbackSchemaForPrompt } from './src/data/presetTemplates.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini AI Client lazily or safely
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// System prompt to guide AI in creating rich, structured UI schemas
const SYSTEM_INSTRUCTION = `You are GenUI AI, an expert UI/UX architect and frontend developer.
Your task is to convert natural language user requests into a rich, interactive, structured JSON UI schema.

The JSON schema MUST follow this TypeScript structure:

interface UISchema {
  title: string;
  description?: string;
  category?: string;
  components: Array<UIComponent>;
}

A UIComponent can be one of:
1. Card Component:
   {
     "id": "unique-id",
     "type": "card",
     "title": "Metric Title",
     "value": "$5,000",
     "subtitle": "Optional small sublabel",
     "change": "+12.5% vs last month",
     "changeType": "positive" | "negative" | "neutral",
     "icon": "DollarSign" | "TrendingUp" | "Users" | "Clock" | "Activity" | "Flame" | "Award" | "CheckCircle",
     "variant": "default" | "primary" | "success" | "warning" | "danger" | "purple"
   }

2. Chart Component:
   {
     "id": "unique-id",
     "type": "chart",
     "title": "Chart Title",
     "chartType": "line" | "bar" | "area" | "pie",
     "xAxisKey": "month" or "category" or "day",
     "description": "Brief chart description",
     "dataKeys": [
       { "key": "revenue", "label": "Revenue ($)", "color": "#10b981" },
       { "key": "expenses", "label": "Expenses ($)", "color": "#ef4444" }
     ],
     "data": [
       { "month": "Jan", "revenue": 4000, "expenses": 2400 },
       { "month": "Feb", "revenue": 5000, "expenses": 2800 },
       { "month": "Mar", "revenue": 6000, "expenses": 3100 }
     ]
   }

3. Table Component:
   {
     "id": "unique-id",
     "type": "table",
     "title": "Table Title",
     "description": "Optional table note",
     "columns": ["Name", "Category", "Amount", "Status"],
     "rows": [
       { "Name": "Item A", "Category": "Hardware", "Amount": "$120", "Status": "Active" }
     ]
   }

4. Form Component:
   {
     "id": "unique-id",
     "type": "form",
     "title": "Form Title",
     "description": "Optional instructions",
     "submitLabel": "Submit Form",
     "fields": [
       {
         "id": "f1",
         "name": "amount",
         "label": "Expense Amount",
         "type": "number",
         "placeholder": "e.g. 500",
         "required": true
       },
       {
         "id": "f2",
         "name": "category",
         "label": "Category",
         "type": "select",
         "options": ["Food", "Travel", "Software", "Equipment"]
       }
     ]
   }

5. List Component:
   {
     "id": "unique-id",
     "type": "list",
     "title": "List Title",
     "items": [
       {
         "id": "item-1",
         "text": "Task or log entry",
         "status": "pending" | "completed" | "in_progress",
         "tag": "Priority High",
         "subtitle": "Additional details"
       }
     ]
   }

6. Banner Component:
   {
     "id": "unique-id",
     "type": "banner",
     "title": "Notice Title",
     "message": "Important message or notification text.",
     "variant": "info" | "success" | "warning" | "danger"
   }

7. ButtonGroup Component:
   {
     "id": "unique-id",
     "type": "buttonGroup",
     "title": "Quick Actions",
     "buttons": [
       { "id": "btn1", "label": "Export Report", "variant": "primary", "actionMessage": "Exporting data report..." },
       { "id": "btn2", "label": "Refresh Metrics", "variant": "secondary", "actionMessage": "Refreshing live metrics..." }
     ]
   }

Rules:
- Generate UI components that logically fit the user's prompt.
- If the user asks for a specific component (like a "registration form", "settings table", or "profile card"), you should generate just that component or a focused layout centered around it. Do not force a full dashboard.
- If the user asks for a full dashboard or complex layout, create 4 to 8 diverse, realistic, and complete UI components (e.g. cards, charts, tables).
- Provide clean, professional labels and plausible mock data tailored to the specific request domain (e.g. startup, fitness, education, project tracking, e-commerce, recipe management, real estate, etc.).
- Never leave fields empty. Ensure every component has an 'id'.
`;

async function generateUISchemaHandler(req: express.Request, res: express.Response) {
  const prompt = req.body?.prompt;
  if (!prompt || typeof prompt !== 'string') {
    res.status(400).json({ error: 'Prompt is required and must be a string.' });
    return;
  }

  const ai = getGeminiClient();

  if (!ai) {
    console.log('No GEMINI_API_KEY found. Serving fallback mock response.');
    const fallbackSchema = getFallbackSchemaForPrompt(prompt);
    res.json({
      schema: fallbackSchema,
      source: 'mock',
      message: 'Generated using default high-fidelity response engine (No API Key detected).',
    });
    return;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Generate a dynamic UI schema for the following prompt: "${prompt}"`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error('Gemini API returned empty response text.');
    }

    const schema = JSON.parse(text);
    res.json({
      schema,
      source: 'gemini',
      message: 'Successfully generated dynamic UI schema using Gemini AI.',
    });
  } catch (err: any) {
    console.error('Error in Gemini UI generation:', err?.message || err);
    const fallbackSchema = getFallbackSchemaForPrompt(prompt);
    res.json({
      schema: fallbackSchema,
      source: 'mock_fallback',
      message: `Gemini call encountered issue: ${err?.message || 'Error'}. Fallback template loaded.`,
    });
  }
}

// API Routes
app.post('/generate-ui', generateUISchemaHandler);
app.post('/api/generate-ui', generateUISchemaHandler);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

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
    console.log(`[GenUI Builder Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
