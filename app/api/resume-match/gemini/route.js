import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);
// Note: Use gemini-1.5-flash or gemini-2.0-flash-exp for latest features
const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

// Handle POST requests (Standard app logic)
export async function POST(req) {
  try {
    const { prompt } = await req.json();
    const result = await model.generateContent(prompt || "Hello!");
    const response = await result.response;
    return NextResponse.json({ text: response.text() });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// Handle GET requests (For direct browser testing)
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const prompt = searchParams.get("prompt") || "Say hello world";

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return NextResponse.json({ 
      prompt_used: prompt,
      text: response.text() 
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
