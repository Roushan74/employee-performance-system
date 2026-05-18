const axios = require('axios');

const getAIRecommendations = async (employeeData) => {
  const prompt = `
    Analyze the following employee and provide a professional recommendation.
    Employee Profile:
    - Name: ${employeeData.name}
    - Department: ${employeeData.department}
    - Experience: ${employeeData.experience} years
    - Performance Score: ${employeeData.performanceScore}/100
    - Skills: ${employeeData.skills.join(', ')}

    Please return a JSON object with EXACTLY the following structure (no markdown wrapping like \`\`\`json):
    {
      "promotionRecommendation": "String: Yes/No, and short reason",
      "trainingSuggestions": ["String: suggestion 1", "String: suggestion 2"],
      "feedback": "String: constructive AI feedback",
      "rankingAnalysis": "String: tier ranking e.g., Top 10%, Average, Needs Improvement"
    }
  `;

  try {
    const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
      model: 'openai/gpt-5.2', // Fallbacks can be configured if needed
      messages: [
        { role: 'system', content: 'You are an expert HR Analyst AI. Respond only in valid JSON.' },
        { role: 'user', content: prompt }
      ]
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    const aiResponse = response.data.choices[0].message.content;
    
    // Strip markdown format if present
    const cleanJSON = aiResponse.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanJSON);
  } catch (error) {
    console.error('AI Service Error:', error.response ? error.response.data : error.message);
    throw new Error('Failed to generate AI recommendation.');
  }
};

module.exports = { getAIRecommendations };
