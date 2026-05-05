import express from "express";
import OpenAI from "openai";
import { generateDynamicResponse } from "../utils/aiHelper.js";

const router = express.Router();

router.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message) {
      return res.status(400).json({ error: "Message required" });
    }

    // ✅ Try OpenAI first
    try {
      const openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });

      const completion = await openai.responses.create({
        model: "gpt-4o-mini",
        input: message,
      });

      return res.json({
        reply: completion.output_text,
        source: "openai",
      });

    } catch (apiError) {
      console.log("⚠️ OpenAI failed, using smart fallback");

      // 🔥 USE DYNAMIC RESPONSE
      const reply = await generateDynamicResponse(message);

      return res.json({
        reply,
        source: "fallback-smart",
      });
    }

  } catch (err) {
    console.error("🔥 SERVER ERROR:", err);

    return res.status(500).json({
      error: "Server error",
    });
  }
});

export default router;