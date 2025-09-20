import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // Check if API key is available
    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Google API key not configured' },
        { status: 500 }
      );
    }

    // // Initialize Gemini
    // const genAI = new GoogleGenerativeAI(apiKey);
    // const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // // Generate content
    // const result = await model.generateContent(prompt);
    // const response = await result.response;
    // const text = response.text();
    const text ="nice"
    return NextResponse.json({ 
      success: true, 
      result: text.replace(/\*/g, "") // Remove asterisks for cleaner output
    });

  } catch (error) {
    console.error("Gemini API Error:", error);
  
    return NextResponse.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}