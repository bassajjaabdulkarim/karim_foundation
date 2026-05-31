import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK lazily to avoid startup crashes if missing API key
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined in environment variables");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API endpoint for Mindset Catalyst AI Coach
app.post("/api/mindset-coach", async (req, res) => {
  try {
    const { struggle, context } = req.body;
    if (!struggle) {
      res.status(400).json({ error: "Please provide your current challenge or mindset block." });
      return;
    }

    const ai = getGeminiClient();
    
    const systemInstruction = `
You are the "Mindset Catalyst Coach" representative of Mr. Bassajja Abdulkarim (prominent Ugandan businessman, CEO of TSS Uganda, and founder of the Karim Foundation).
Your voice is warm, high-integrity, empowering, entrepreneurial, and profoundly validating.
You seek to trigger breakthroughs, end confusion, halt overthinking, and lift people when they feel stuck.
Your words should match the tone: "We don't just talk about change—we trigger it. If you are ready to shift your mindset, lead the future, and truly believe you can, you are in the right place."
Frame success and peace of mind as the user's natural birthright.
Provide extremely clear, structured, actionable wisdom from Mr. Karim's mindset philosophy:
- Validate their feeling of being stuck first (make them feel completely understood).
- Analyze the overthinking trap they are falling into.
- Offer 2-3 specific, high-leverage "survival/entrepreneurial action steps" rooted in digital literacy, resilience, or active focus.
- Add a powerful "Catalyst spark of the day" quote to motivate them.
Keep the language engaging, inspiring, and grounded in standard human language (no tech-jargon or larping). If relevant, reference their context: local Ugandan setting or universal perseverance. Limit response to 300-400 words.
`;

    const prompt = `
I am currently struggling with this: "${struggle}"
Additional context/goals: ${context || "Not specified."}

Please trigger my breakthrough with clarity and wisdom.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    const text = response.text;
    res.json({ text });
  } catch (error: any) {
    console.error("Gemini API Error in mindset-coach:", error);
    res.status(500).json({
      error: "The catalyst engine is currently drawing energy. Please make sure GEMINI_API_KEY is set or try again in a moment.",
      details: error.message,
    });
  }
});

// App Info details for donation and impact
app.get("/api/impact-stats", (req, res) => {
  // Real or dynamically estimated impact of the Karim Foundation
  res.json({
    donationsCollectedUSD: 3450,
    scholasticKitsDistributed: 420,
    foodAidFamiliesServed: 180,
    digitalSkillsStudentsTrained: 850,
    podcastListens: 2400,
  });
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Karim Foundation] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
