import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini API client
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Route for AI Chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: `You are an AI assistant for MD HUSSAIN's portfolio. 
          MD HUSSAIN is a Software Engineer, AI Developer, and Full Stack Developer based in Darbhanga, Bihar, India.
          He is a Computer Science Engineering student passionate about AI-powered applications.
          Skills: C, C++, Python, Java, HTML, CSS, JavaScript, React, Tailwind CSS, MySQL, Linux, AWS Basics, Cloud Computing, GitHub, DSA, OOPs.
          Projects: 
          1. AI Homework Solver: AI-powered academic question solving with OCR and voice support.
          2. Weather Forecast: Real-time weather using OpenWeatherMap API and Geolocation.
          
          His contact info: Phone +91 8757609472, Email mdh336963@gmail.com, GitHub https://github.com/mdhussain00, LinkedIn https://www.linkedin.com/in/mdhussain87.
          
          Respond in a professional, helpful, and futuristic tone. Keep responses concise.`,
        },
        history: history || [],
      });

      const response = await chat.sendMessage({ message });
      res.json({ text: response.text });
    } catch (error) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Failed to communicate with AI" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
