// Secure StudyMate AI backend starter.
// Install: npm install
// Run: OPENAI_API_KEY=your_key npm start
// Keep the API key in the server environment. NEVER put it in index.html.
const express = require("express");
const path = require("path");
const OpenAI = require("openai");
const app = express();
app.use(express.json({limit:"1mb"}));
app.use(express.static(path.join(__dirname)));
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
app.post("/api/chat", async (req,res) => {
  try {
    if (!process.env.OPENAI_API_KEY) return res.status(503).json({error:"AI backend is not configured"});
    const {question, context={}} = req.body || {};
    if (!question || typeof question !== "string") return res.status(400).json({error:"A question is required"});
    const system = `You are StudyMate AI, a supportive educational assistant. Be clear, age-appropriate, accurate, and explain step by step when useful. Never claim you checked an official syllabus or source unless the application supplied that source. If curriculum context is supplied, follow it; if uncertain, say so and ask for the student's textbook or official source. Distinguish general knowledge from curriculum-verified content. For flashcards mode, return only a valid JSON array of objects with question and answer keys.`;
    const result = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: system + "\nSession context: " + JSON.stringify(context),
      input: question
    });
    res.json({answer: result.output_text || "I couldn't produce a response. Please try again."});
  } catch (err) {
    console.error(err);
    res.status(500).json({error:"The AI service could not complete the request."});
  }
});
const port = process.env.PORT || 3000;
app.listen(port,()=>console.log(`StudyMate running at http://localhost:${port}`));
