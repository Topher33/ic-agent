import 'dotenv/config';
import { ChatAnthropic } from '@langchain/anthropic';
import { ChatPromptTemplate } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';
import { RunnableSequence } from '@langchain/core/runnables';

export class ICAgent {
  constructor(options = {}) {
    const modelName = options.modelName || process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022';
    const apiKey = options.apiKey || process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      throw new Error('ANTHROPIC_API_KEY is required');
    }

    this.model = new ChatAnthropic({
      anthropicApiKey: apiKey,
      modelName: modelName,
      temperature: options.temperature || 0.7,
    });

    this.outputParser = new StringOutputParser();
  }

  async chat(message, systemPrompt = 'You are a helpful AI assistant.') {
    if (!message || typeof message !== 'string') {
      throw new Error('Message must be a non-empty string');
    }

    const prompt = ChatPromptTemplate.fromMessages([
      ['system', systemPrompt],
      ['human', '{input}'],
    ]);

    const chain = RunnableSequence.from([
      prompt,
      this.model,
      this.outputParser,
    ]);

    const response = await chain.invoke({ input: message });
    return response;
  }

  async invoke(input) {
    if (!input || typeof input !== 'string') {
      throw new Error('Input must be a non-empty string');
    }

    const response = await this.model.invoke(input);
    return this.outputParser.invoke(response);
  }
}

export async function createAgent(options = {}) {
  return new ICAgent(options);
}
