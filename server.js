import express from "express";
import "dotenv/config";

const app = express();
const PORT = Number(process.env.PORT || 10000);
const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

app.use(express.json({ limit: "1mb" }));
app.get("/health", (_req, res) => res.json({ ok: true, service: "JARVIS Gemini Backend" }));
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  try {
    if (!API_KEY) return res.status(503).json({ error: "সার্ভারে GEMINI_API_KEY সেট করা হয়নি।" });
    const { system = "", messages = [] } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "বার্তা পাওয়া যায়নি।" });
    }
    const contents = messages.slice(-12).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.content || "").slice(0, 12000) }]
    }));
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": API_KEY },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: String(system).slice(0, 16000) }] },
          contents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 1200 }
        })
      }
    );
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = data?.error?.message || "Gemini API অনুরোধ ব্যর্থ হয়েছে।";
      return res.status(502).json({ error: message });
    }
    const reply = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("").trim();
    if (!reply) return res.status(502).json({ error: "Gemini কোনো উত্তর দেয়নি।" });
    res.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    res.status(500).json({ error: "সার্ভারে সমস্যা হয়েছে। পরে আবার চেষ্টা করুন।" });
  }
});

app.listen(PORT, "0.0.0.0", () => console.log(`JARVIS listening on ${PORT}`));
