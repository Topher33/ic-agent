# IC Agent

A LangChain-powered agent using Anthropic's Claude for intelligent inference.

## Installation

```bash
npm install
```

## Configuration

Copy `.env.example` to `.env` and add your Anthropic API key:

```bash
cp .env.example .env
```

Edit `.env`:
```
ANTHROPIC_API_KEY=your_actual_api_key
ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
```

## Usage

```javascript
import { ICAgent } from './agent.js';

const agent = new ICAgent();
const response = await agent.chat('What is the capital of France?');
console.log(response);
```

## Scripts

- `npm test` - Run tests
- `npm run test:coverage` - Run tests with coverage (requires 70% minimum)
- `npm run lint` - Run ESLint

## Project Structure

- `agent.js` - Main agent implementation
- `tests/` - Test files
- `.env` - Environment variables (not committed)
- `eslint.config.mjs` - ESLint configuration
- `jest.config.js` - Jest test configuration
