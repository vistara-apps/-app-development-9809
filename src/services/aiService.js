import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateStartupMatches = async (investmentCriteria) => {
  try {
    const prompt = `
      Based on the following investment criteria, suggest 3 startup matches with detailed profiles:
      
      Investment Criteria: ${investmentCriteria}
      
      For each startup, provide:
      - Company name
      - Industry
      - Stage (Pre-Seed, Seed, Series A, etc.)
      - Brief description (2-3 sentences)
      - Why it matches the criteria
      - Estimated valuation range
      - Key metrics or traction points
      
      Format the response as a JSON array of startup objects.
    `;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert startup investment advisor. Provide realistic and detailed startup recommendations based on investment criteria."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    const response = completion.choices[0]?.message?.content;
    
    try {
      return JSON.parse(response);
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      return [];
    }
  } catch (error) {
    console.error('Error generating startup matches:', error);
    throw new Error('Failed to generate startup matches');
  }
};

export const generateInvestmentInsights = async (portfolioData) => {
  try {
    const prompt = `
      Analyze the following investment portfolio and provide insights:
      
      Portfolio Data: ${JSON.stringify(portfolioData)}
      
      Provide:
      1. Overall portfolio performance analysis
      2. Risk assessment
      3. Diversification recommendations
      4. Top performing investments analysis
      5. Areas for improvement
      
      Keep the response concise and actionable.
    `;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a professional investment analyst specializing in startup portfolios."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.5,
      max_tokens: 800
    });

    return completion.choices[0]?.message?.content;
  } catch (error) {
    console.error('Error generating investment insights:', error);
    throw new Error('Failed to generate insights');
  }
};