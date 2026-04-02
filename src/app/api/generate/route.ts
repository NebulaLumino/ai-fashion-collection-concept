import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { OpenAI } = await import("openai");
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const body = await req.json();
    const { season, theme, targetMarket, silhouettePreferences, colorPreferences, priceTier } = body;

    const prompt = `You are an expert fashion creative director. Generate a comprehensive AI Fashion Collection Concept & Mood Board based on the following inputs:

**Inputs:**
- Season: ${season || "Not specified"}
- Theme: ${theme || "Not specified"}
- Target Market: ${targetMarket || "Not specified"}
- Silhouette Preferences: ${silhouettePreferences || "Not specified"}
- Color Preferences: ${colorPreferences || "Not specified"}
- Price Tier: ${priceTier || "Not specified"}

**Output a detailed report with these sections:**

## 1. Collection Concept Narrative
Write a compelling 3-4 paragraph collection concept narrative that ties together the season, theme, and target market. Include the emotional tone, creative inspiration, and market positioning.

## 2. Mood Board Description
Describe a visual mood board with specific imagery references, texture notes, photography style direction, and spatial/environmental concepts. Be specific about what images, objects, and atmospheres would appear.

## 3. Key Pieces List
List 8-10 hero/key pieces for the collection with specific garment descriptions, their role in the collection, and how they reflect the concept.

## 4. Color Palette
Provide a cohesive color palette of 5-7 colors with hex codes, color names, and how each functions in the palette (dominant, accent, neutral, etc.).

## 5. Fabric & Material Direction
Suggest 3-5 fabric/material directions with fiber content, texture descriptions, and how they support the concept and price tier.

Format everything clearly with headers and bullet points. Be specific and actionable for a fashion design team.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: "You are a world-class fashion creative director with expertise in trend forecasting, textile design, and luxury brand strategy. Provide detailed, inspiring, and commercially viable fashion insights.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.8,
      max_tokens: 2000,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    console.error("Generate error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
