"use client";

interface SummarizeResponse {
  summary: string;
  error?: string;
}

export const aiService = {
  async summarizeNote(content: string): Promise<SummarizeResponse> {
    try {
      const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY;
      
      if (!apiKey) {
        return {
          summary: '',
          error: 'API key is missing. Please add NEXT_PUBLIC_GROQ_API_KEY to your .env.local file.'
        };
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
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'llama3-8b-8192',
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
        return { 
          summary: '',
          error: `API Error: ${errorData.error?.message || response.statusText || 'Unknown error'}`
        };
      }
      
      const data = await response.json();
      const summary = data.choices?.[0]?.message?.content?.trim() || '';
      console.log('Summary:', summary);
      
      return { summary: summary };
    } catch (error) {
      console.error('Error summarizing note:', error);
      return { 
        summary: '',
        error: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }
}; 