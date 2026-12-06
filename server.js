const express = require("express");
const path = require("path");
const app = express();
app.use(express.json({limit:"1mb"}));
app.use(express.static(__dirname));
app.post("/api/chat", async (req,res) => {
  const message = String(req.body?.message || "").trim();
  if (!message) return res.status(400).json({error:"Please enter a question."});
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({error:"AI is not connected. Set OPENAI_API_KEY on the server host; never put it in index.html."});
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method:"POST",
      headers:{"Authorization":`Bearer ${process.env.OPENAI_API_KEY}`,"Content-Type":"application/json"},
      body:JSON.stringify({model:process.env.OPENAI_MODEL || "gpt-4.1-mini",input:message})
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({error:data.error?.message || "AI request failed."});
    const reply = (data.output || []).flatMap(x=>x.content || []).filter(x=>x.type==="output_text").map(x=>x.text).join("\n");
    res.json({reply:reply || "The AI returned no text."});
  } catch (e) { res.status(500).json({error:"Could not reach the AI service."}); }
});
const port = process.env.PORT || 3000;
app.listen(port,()=>console.log(`StudyMate AI running on port ${port}`));