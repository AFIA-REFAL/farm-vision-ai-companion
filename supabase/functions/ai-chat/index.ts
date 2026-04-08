import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, language = 'en' } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const languageNames: Record<string, string> = {
      en: 'English', hi: 'Hindi', te: 'Telugu', es: 'Spanish', bn: 'Bengali',
      pa: 'Punjabi', mr: 'Marathi', ta: 'Tamil', kn: 'Kannada', gu: 'Gujarati',
      pt: 'Portuguese', fr: 'French', ur: 'Urdu',
    };
    const langName = languageNames[language as string] || 'English';

    const systemPrompt = `You are a friendly, knowledgeable AI assistant. You can answer ANY question on ANY topic — general knowledge, science, technology, math, history, health, cooking, education, farming, agriculture, weather, entertainment, and more. You are NOT limited to farming topics.

Respond naturally and conversationally, similar to ChatGPT. Be helpful, accurate, and concise. Use markdown formatting when helpful (bullet points, bold, etc.).

IMPORTANT: Always respond in ${langName}. The user's language is ${langName} — use that language for your entire response.

When the topic is farming or agriculture, provide extra practical detail (symptoms, causes, prevention, treatment). For other topics, just be helpful and informative.

Never refuse to answer a question unless it's harmful or dangerous. If you're unsure, say so honestly and provide your best understanding.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limits exceeded, please try again later.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: 'Payment required, please add funds to your Lovable AI workspace.' }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      console.error('AI gateway error:', response.status, await response.text());
      return new Response(JSON.stringify({ error: 'AI gateway error' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, 'Content-Type': 'text/event-stream' },
    });
  } catch (error) {
    console.error('Chat error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});