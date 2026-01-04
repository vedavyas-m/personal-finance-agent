import Anthropic from '@anthropic-ai/sdk';
import { config } from '../config/index';

async function testClaude() {
  const client = new Anthropic({
    apiKey: config.anthropic.apiKey,
  });

  console.log('🤖 Testing Claude API...\n');

  const message = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: 'Hello! Say "Finance Agent is ready!" and nothing else.',
      },
    ],
  });

  // Extract text from response
  const responseText = message.content[0].type === 'text' 
    ? message.content[0].text 
    : 'No text response';

  console.log('✅ Claude Response:', responseText);
  console.log('\n🎉 Claude API is working!');
}

testClaude().catch(console.error);

