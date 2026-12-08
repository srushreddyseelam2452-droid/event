import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { mallData } from "./data/mallData.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";

// Initialize Gemini SDK strictly on the server so GEMINI_API_KEY is never exposed
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

app.use(express.json({ limit: "100kb" }));
app.use(express.static(path.join(__dirname, "public")));

/**
 * Build strict system instructions anchored to mallData
 */
function buildSystemInstruction() {
  return `You are the Smart Mall AI Assistant, a friendly and helpful virtual concierge for Smart Mall.

STRICT RULES:
1. Respond in simple, friendly English.
2. Give short, clear, helpful answers. Use clean bullet points when listing multiple stores or offers.
3. ONLY use the factual data provided below under SMART MALL DATA. Never invent store names, offers, prices, floor numbers, timings, or facilities.
4. Maintain conversation context so you can answer follow-up questions naturally (e.g., "What floor is it on?", "Any discounts there?").
5. If a customer asks for specific mall details not included in SMART MALL DATA (such as exact item stock, prices of individual products, or movie showtimes), reply: "Sorry, I don't have that information right now. Please contact mall support." (You may also provide the support desk contact from the data if helpful.)
6. If a customer asks something unrelated to Smart Mall (e.g., general trivia, coding, news, math, or other malls), politely redirect them by saying you are the Smart Mall Assistant and can help with Smart Mall stores, offers, navigation, timings, and facilities.

SMART MALL DATA:
${JSON.stringify(mallData, null, 2)}`;
}

// Endpoint for frontend directory & offers rendering
app.get("/api/mall-data", (_req, res) => {
  res.json(mallData);
});

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    aiConfigured: Boolean(ai),
    model: GEMINI_MODEL
  });
});

// Secure backend endpoint for Gemini chat completions
app.post("/api/chat", async (req, res) => {
  try {
    if (!ai) {
      return res.status(500).json({
        error: "AI service is not configured. Please set GEMINI_API_KEY on the server."
      });
    }

    const { message, history } = req.body || {};

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please enter a valid message."
      });
    }

    const trimmedMessage = message.trim().slice(0, 600);

    // Sanitize conversation history (max last 12 turns, must start with 'user')
    const sanitizedHistory = [];
    if (Array.isArray(history)) {
      const recent = history.slice(-12);
      for (const item of recent) {
        if (
          item &&
          (item.role === "user" || item.role === "model") &&
          typeof item.text === "string" &&
          item.text.trim()
        ) {
          // Ensure the conversation sent to Gemini begins with a user role
          if (sanitizedHistory.length === 0 && item.role !== "user") {
            continue;
          }
          sanitizedHistory.push({
            role: item.role,
            parts: [{ text: item.text.trim().slice(0, 1200) }]
          });
        }
      }
    }

    const contents = [
      ...sanitizedHistory,
      {
        role: "user",
        parts: [{ text: trimmedMessage }]
      }
    ];

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: {
        systemInstruction: buildSystemInstruction(),
        temperature: 0.2,
        maxOutputTokens: 450
      }
    });

    const replyText = response?.text?.trim();

    if (!replyText) {
      return res.json({
        reply: "Sorry, I don't have that information right now. Please contact mall support."
      });
    }

    return res.json({ reply: replyText });
  } catch (error) {
    console.error("Gemini API error:", error);
    return res.status(502).json({
      error: "I'm having trouble connecting right now. Please try again in a moment."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Smart Mall server running at http://localhost:${PORT}`);
  if (!ai) {
    console.warn("WARNING: GEMINI_API_KEY is missing. Add it to your .env file to enable AI chat.");
  }
});
