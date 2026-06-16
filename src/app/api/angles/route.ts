import { GoogleGenAI } from "@google/genai";
import { NextRequest } from "next/server";
// SELF-NOTE: server-only route -> GEMINI_API_KEY never reaches the browser. This is THE security point to explain in interview.
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Run on Node (the Gemini SDK needs Node, not the Edge runtime). Allow up to
// 60s — grounded Google Search calls can exceed Vercel's short default timeout.
export const runtime = "nodejs";
export const maxDuration = 60;

// Pull the JSON array out of the model text. With Google Search grounding we
// can't use responseMimeType:"application/json" (incompatible with tools), so
// the model may wrap JSON in prose/fences — extract defensively.
function extractAngles(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    const start = text.indexOf("[");
    const end = text.lastIndexOf("]");
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(text.slice(start, end + 1));
      } catch {
        /* fall through */
      }
    }
    return [];
  }
}

export async function POST(req: NextRequest) {
  try {
    const { business } = await req.json();
    // SELF-NOTE: cheap guard against empty/huge/abusive input
    if (!business || typeof business !== "string" || business.trim().length < 3) {
      return Response.json({ error: "Tell us a bit about your business." }, { status: 400 });
    }
    const input = business.trim().slice(0, 500);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // SELF-NOTE: fast + grounding-capable; swap to gemini-3.5-flash to upgrade
      contents: `You are a senior strategist at a MarTech agency. Use web search to ground current, real market context for the business below, then return EXACTLY 3 distinct marketing angles.
Return ONLY a JSON array (no prose, no markdown fences). Each item:
{
  "angle": "<3-5 word strategy name>",
  "hook": "<one scroll-stopping ad headline>",
  "why": "<2-3 sentence insight: who it targets + the data/behaviour that makes it convert>",
  "dataPoints": [ {"label": "<<=10 chars>", "value": <number 0-100>} ],  // EXACTLY 3-4 points; a comparable 0-100 series that visualises this angle (e.g. projected lift by channel, audience intent by segment, or share of demand). Make values distinct.
  "estimated": <true if the numbers are your own estimate, false if grounded in the search results>
}
Make the three angles genuinely different from each other. Prefer real, recent figures you found via search; if a number can't be grounded, set "estimated": true.
Business: ${input}`,
      // SELF-NOTE: grounding = honest, cite real sources. temp 0.9 = creative.
      config: { tools: [{ googleSearch: {} }], temperature: 0.9 },
    });

    const angles = extractAngles(response.text ?? "");

    // Grounding sources from the response metadata (real URLs the model used).
    const chunks =
      (response.candidates?.[0]?.groundingMetadata?.groundingChunks as
        | { web?: { uri?: string; title?: string } }[]
        | undefined) ?? [];
    const sources = chunks
      .map((c) => ({ title: c.web?.title ?? c.web?.uri ?? "Source", uri: c.web?.uri ?? "" }))
      .filter((s) => s.uri)
      .slice(0, 6);

    return Response.json({ angles, sources, grounded: sources.length > 0 });
  } catch (err) {
    console.error("angles error:", err);
    return Response.json({ error: "Couldn't generate angles. Try again." }, { status: 500 });
  }
}
