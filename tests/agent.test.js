import { ICAgent, createAgent } from '../agent.js';

describe('ICAgent', () => {
  let originalEnv;

  beforeEach(() => {
    originalEnv = process.env;
    process.env = {
      ...originalEnv,
      ANTHROPIC_API_KEY: 'test-api-key-sk-ant-1234567890',
      ANTHROPIC_MODEL: 'claude-3-5-sonnet-20241022',
    };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  describe('constructor', () => {
    it('should create an agent with environment variables', () => {
      const agent = new ICAgent();
      expect(agent).toBeDefined();
      expect(agent.model).toBeDefined();
      expect(agent.outputParser).toBeDefined();
    });

    it('should create an agent with custom options', () => {
      const agent = new ICAgent({
        apiKey: 'custom-key-sk-ant-test',
        modelName: 'claude-3-opus-20240229',
        temperature: 0.5,
      });
      expect(agent).toBeDefined();
      expect(agent.model).toBeDefined();
    });

    it('should throw error if API key is not provided', () => {
      delete process.env.ANTHROPIC_API_KEY;
      expect(() => new ICAgent()).toThrow('ANTHROPIC_API_KEY is required');
    });

    it('should use default model if not specified', () => {
      delete process.env.ANTHROPIC_MODEL;
      const agent = new ICAgent();
      expect(agent).toBeDefined();
    });

    it('should accept custom temperature', () => {
      const agent = new ICAgent({ temperature: 0.9 });
      expect(agent).toBeDefined();
    });
  });

  describe('chat - validation', () => {
    it('should throw error for empty message', async () => {
      const agent = new ICAgent();
      await expect(agent.chat('')).rejects.toThrow('Message must be a non-empty string');
    });

    it('should throw error for null message', async () => {
      const agent = new ICAgent();
      await expect(agent.chat(null)).rejects.toThrow('Message must be a non-empty string');
    });

    it('should throw error for undefined message', async () => {
      const agent = new ICAgent();
      await expect(agent.chat(undefined)).rejects.toThrow('Message must be a non-empty string');
    });

    it('should throw error for non-string message', async () => {
      const agent = new ICAgent();
      await expect(agent.chat(123)).rejects.toThrow('Message must be a non-empty string');
    });
  });

  describe('invoke - validation', () => {
    it('should throw error for empty input', async () => {
      const agent = new ICAgent();
      await expect(agent.invoke('')).rejects.toThrow('Input must be a non-empty string');
    });

    it('should throw error for null input', async () => {
      const agent = new ICAgent();
      await expect(agent.invoke(null)).rejects.toThrow('Input must be a non-empty string');
    });

    it('should throw error for undefined input', async () => {
      const agent = new ICAgent();
      await expect(agent.invoke(undefined)).rejects.toThrow('Input must be a non-empty string');
    });

    it('should throw error for non-string input', async () => {
      const agent = new ICAgent();
      await expect(agent.invoke({})).rejects.toThrow('Input must be a non-empty string');
    });
  });

  describe('createAgent', () => {
    it('should create an agent instance', async () => {
      const agent = await createAgent();
      expect(agent).toBeInstanceOf(ICAgent);
    });

    it('should pass options to the constructor', async () => {
      const agent = await createAgent({ temperature: 0.3 });
      expect(agent).toBeInstanceOf(ICAgent);
    });

    it('should create agent with custom API key', async () => {
      const agent = await createAgent({ apiKey: 'custom-sk-ant-test' });
      expect(agent).toBeInstanceOf(ICAgent);
    });
  });
});
