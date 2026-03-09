import Anthropic from '@anthropic-ai/sdk';
import * as dotenv from 'dotenv';

// Load environment variables 
dotenv.config();

// Initialize claude client 
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function healSelector(pageContent: string, failedSelector: string, errorMsg: string) {
  console.log(`🤖 AI Healing process started for selector: "${failedSelector}"...`);

  const prompt = `
    I am running a Playwright automation script and a selector failed.
    
    Here is the failed selector: "${failedSelector}"
    Here is the error message: "${errorMsg}"
    
    Below is the simplified HTML structure of the page:
    ---
    ${pageContent}
    ---
    
    TASK: Analyze the HTML and find the most robust, valid Playwright selector (CSS or XPath) that corresponds to the element the user likely intended to click.
    If the ID or Class changed, find it by text, attribute, or relative position.
    
    RETURN FORMAT: Just return the new selector string. Do not add explanation or quotes.
  `;

  try {
    const message = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 100,
      temperature: 0,
      system: "You are an expert Test Automation Engineer specializing in Playwright self-healing scripts.",
      messages: [
        { role: "user", content: prompt }
      ]
    });

    // Extract Response 
    const contentBlock = message.content[0];
    if (contentBlock.type === 'text') {
        const newSelector = contentBlock.text.trim();
        console.log(`✅ AI found new selector: ${newSelector}`);
        return newSelector;
    } else {
        throw new Error("AI response was not text");
    }

  } catch (error) {
    console.error("❌ AI Healing failed:", error);
    return null;
  }
}