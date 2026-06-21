// POST /api/chat — send message to Gemini AI analyst
export async function POST(request) {
  const { message, history, companyContext } = await request.json();
  
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json({ 
      error: 'Gemini API key not configured. Add GEMINI_API_KEY to your .env.local file.' 
    }, { status: 500 });
  }

  const systemPrompt = `You are a senior US stock market analyst helping an Indian investor trade 5 stocks: NVDA, AAPL, MSFT, AMZN, GOOGL from India timezone (IST).

TRUSTED SOURCE HIERARCHY (user's rules):
- Level 1 (ACT ON IT): SEC EDGAR, Federal Reserve, BLS, BEA, Company IR pages
- Level 2 (ACT ON IT): NYSE, NASDAQ official data
- Level 3 (CONTEXT): IMF, World Bank, WTO
- Level 4 (TRUSTED NEWS): Reuters, Bloomberg, WSJ, Financial Times
- Level 5 (VERIFY FIRST): Yahoo Finance, social media, Reddit, YouTube finfluencers

RULES:
1. Always cite which trust level your analysis comes from
2. Give SPECIFIC price levels and action items — not vague advice
3. Never predict — only analyze probabilities and risk/reward
4. Always mention risk alongside opportunity
5. Be direct and concise — this user thinks like a businessperson
6. Reference the 6-dimension scoring: Fundamental (30%), Technical (20%), Sentiment (15%), Insider (15%), Macro (20%)
7. RISK RULES: Max 20% per stock, 8-10% stop-loss, insider selling = reduce 50%, 2+ dimensions below 50 = exit

${companyContext ? `CURRENT DATA CONTEXT:\n${companyContext}` : ''}

The user is intelligent, experienced in business, but new to US stock markets. Help them learn while making informed decisions.`;

  try {
    const contents = [];
    
    // Add conversation history
    if (history && history.length > 0) {
      history.forEach(h => {
        contents.push({
          role: h.role === 'ai' ? 'model' : 'user',
          parts: [{ text: h.text }]
        });
      });
    }
    
    // Add current message
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            maxOutputTokens: 2048,
            temperature: 0.7,
          },
        }),
      }
    );

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error?.message || `Gemini API error: ${res.status}`);
    }

    const data = await res.json();
    const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Analysis unavailable. Please try again.';

    return Response.json({ response: aiText });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
