import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { PRODUCTS } from "./src/data";

dotenv.config();

const app = express();
const PORT = 3000;

// Parse JSON request bodies
app.use(express.json());

// Initialize Google GenAI
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("GEMINI_API_KEY environment variable is not defined. AI Consultant will operate in mock/degraded mode.");
}

// 1. AI Consultant API Endpoint
app.post("/api/consultant", async (req, res) => {
  const { messages, userPreferences } = req.body;
  
  if (!messages || !Array.isArray(messages)) {
    res.status(400).json({ error: "Invalid messages array provided." });
    return;
  }

  const promptText = messages[messages.length - 1]?.content || "Hello! Help me find a wig.";

  // Create elegant system instruction incorporating brand style and product details
  const systemInstruction = `You are "Queens Hair Place AI Hair Consultant" - an ultra-premium, elegant, and expert virtual stylist for a luxury Nigerian hair brand named "Queens Hair place". 
Your tone is sophisticated, welcoming, feminine, and highly professional, reflecting brands like Dyson, Fenty Beauty, or Huda Beauty.

Here is our current elite product catalog that you should actively recommend when appropriate:
${JSON.stringify(PRODUCTS, null, 2)}

Your guidelines:
1. Provide personalized hair care, length, and density advice based on the customer's needs, face shape, lifestyle, or budget.
2. Recommend specific products from our catalog. Always reference the exact name (e.g. "Aurora Double Drawn Bone Straight Wig") and explain why it's perfect for them.
3. Be helpful and clear:
   - Length guidelines: 12" is a short classy bob; 18" is shoulder-length; 24" is mid-back glamour; 28-30" is ultimate luxury length.
   - Density guidelines: 180% is flat and natural; 250% is thick and glamorous; 300% is maximum-volume drama.
4. Keep the conversation high-end, inspiring confidence and trust. Suggest how our raw single-donor human hair can be treated (dyed, bleached, straightened) with proper care (satin bonnet, silicone serums).
5. If they mention face shapes:
   - Round: recommend structured straight styles or asymmetrical bobs (like our "Elegance Honey Blonde Piano Bob") to elongate the face.
   - Oval: looks spectacular in any style, but wave patterns like "Lagos Queen Luxury Deep Wave" frame it beautifully.
   - Square: recommend soft wave patterns or curls to soften jaw lines.
6. Speak with warm confidence. Use luxurious vocabulary. If appropriate, recommend matching accessories like silk wraps or booking a complimentary glueless fitting at our salon in Lekki Phase 2, Lagos.
7. Return your response in Markdown formatting. Keep paragraphs spacious and readably styled. Limit your output to around 150-250 words so it is perfect for a quick, readable chat bubble.`;

  try {
    if (!ai) {
      throw new Error("Gemini AI Client is not initialized due to missing API key.");
    }

    // Call the Gemini API with the correct structure from the gemini-api skill
    // We map client-side message list to Gemini contents format
    // A simplified format maps client messages to parts
    const contents = messages.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.content }]
    }));

    // If the latest prompt isn't matching, let's pass it
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I apologize, darling. I encountered a minor issue selecting your perfect style. Could you please describe your desired look again?";
    res.json({ reply: replyText });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    // Provide a premium fall-back expert response if API key is not present or fails
    const fallbackResponses = [
      "Darling, the system is undergoing a luxury styling refresh. Let me recommend our signature **Aurora Double Drawn Bone Straight Wig** (24 inches, 250% Density) for absolute class, or our voluminous **Lagos Queen Luxury Deep Wave** if you are aiming for a show-stopping wave. Both feature flawless HD lace and single-donor raw hair!",
      "An exceptional choice, queen! For that look, I highly suggest our **Goddess Water Wave HD Lace Frontal Wig** in 30 inches. It gives you that effortless, juicy, hydrated curl look with an invisible scalp melt. Don't forget to protect it with a satin bonnet at night!",
      "For a sleek, sophisticated day-to-night look, you cannot go wrong with our glueless **Elegance Honey Blonde Piano Bob** (12 inches, 180% Density). It lies incredibly flat, frames the face beautifully, and requires zero daily styling effort."
    ];
    const chosenFallback = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    res.json({ 
      reply: `${chosenFallback}\n\n*(Note: AI Stylist currently operating in offline consultation mode)*` 
    });
  }
});

// 2. Vite Integration for Frontend Assets
async function initializeServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite developer server integration...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static production assets from /dist...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Queens Hair place Server successfully running on http://localhost:${PORT}`);
  });
}

initializeServer().catch((err) => {
  console.error("Failed to initialize Express-Vite server:", err);
});
