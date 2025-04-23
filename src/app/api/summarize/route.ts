import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { content } = await request.json();
    
    if (!content) {
      return NextResponse.json(
        { error: "Content is required" }, 
        { status: 400 }
      );
    }
    
    const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json(
        { error: "API key is missing. Please add NEXT_PUBLIC_GROQ_API_KEY to your .env file." }, 
        { status: 500 }
      );
    }
    
    // Groq API endpoint
    const apiUrl = 'https://api.groq.com/openai/v1/chat/completions';
    
    // The prompt for summarization
    const prompt = `
      Please provide a concise summary of the following note. 
      Focus on the main ideas and key points. 
      Keep the summary brief, around 3-4 sentences.
      
      Note:
      ${content}
    `;
    
    // Make request to Groq API
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.2,
        max_tokens: 150
      })
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      console.error('Groq API Error:', errorData);
      return NextResponse.json(
        { error: `API Error: ${errorData.error?.message || response.statusText || 'Unknown error'}` }, 
        { status: response.status }
      );
    }
    
    const data = await response.json();
    const summary = data.choices?.[0]?.message?.content?.trim() || '';
    
    if (!summary) {
      return NextResponse.json(
        { error: "No summary was generated" }, 
        { status: 500 }
      );
    }
    
    return NextResponse.json({ summary });
    
  } catch (error) {
    console.error('Error in summarize API route:', error);
    return NextResponse.json(
      { error: `Server error: ${error instanceof Error ? error.message : 'Unknown error'}` }, 
      { status: 500 }
    );
  }
} 