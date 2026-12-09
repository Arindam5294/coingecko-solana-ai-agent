# CoinGecko × Solana AI Agent

Autonomous AI agent that analyzes live market data from **CoinGecko** and executes onchain actions on **Solana** via **Jupiter Swap**.

Built for the **Superteam Earn × CoinGecko "Long Tail: AI Agents with CoinGecko Data"** hackathon.

## Features

- 📊 **Live Market Intelligence** - Fetches real-time Solana ecosystem token data from CoinGecko (prices, 24h changes, volume, market cap)
- 🧠 **AI-Powered Analysis** - Uses GPT-4o-mini to evaluate momentum, value setups, and risk factors
- ⚡ **Onchain Execution** - Executes swaps via Jupiter Aggregator on Solana mainnet
- 🛡️ **Risk Management** - Built-in position sizing, slippage protection, and stop-loss logic
- 🔄 **Autonomous Loop** - Runs continuously with configurable intervals

## Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌────────────────────┐
│  CoinGecko API  │────▶│  AI Agent Brain  │────▶│  Jupiter Swap API  │
│  (Market Data)  │     │  (GPT-4o-mini)   │     │  (Solana Execution)│
└─────────────────┘     └──────────────────┘     └────────────────────┘
                                                        │
                                                        ▼
                                               ┌────────────────────┐
                                               │   Solana Network   │
                                               └────────────────────┘
```

## Quick Start

### Prerequisites
- Node.js 20+
- Solana wallet (Phantom/Backpack) with SOL for gas
- CoinGecko API key (free tier works)
- OpenAI API key

### Installation

```bash
git clone https://github.com/Arindam5294/coingecko-solana-ai-agent.git
cd coingecko-solana-ai-agent
npm install
cp .env.example .env
# Edit .env with your keys
npm run dev
```

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `SOLANA_RPC_URL` | Yes | Solana RPC endpoint (mainnet/devnet) |
| `WALLET_PRIVATE_KEY` | Yes | Base58 encoded private key |
| `COINGECKO_API_KEY` | Yes | CoinGecko Demo/Analyst API key |
| `OPENAI_API_KEY` | Yes | OpenAI API key for GPT-4o-mini |
| `JUPITER_API_URL` | No | Jupiter v6 API base URL |

## Usage

### Development Mode
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Run Tests
```bash
npm test
```

## Project Structure

```
src/
├── index.ts              # Main entry point
├── tools/
│   ├── coingecko.ts      # CoinGecko API client
│   └── geckoterminal.ts  # GeckoTerminal onchain data
├── agent/
│   ├── brain.ts          # AI decision engine
│   ├── prompts.ts        # System prompts
│   └── schemas.ts        # Zod validation schemas
├── execution/
│   ├── jupiter.ts        # Jupiter swap execution
│   └── wallet.ts         # Wallet management
└── utils/
    ├── logger.ts         # Structured logging
    └── config.ts         # Configuration loader
```

## CoinGecko Endpoints Used

- `/coins/markets` - Live token prices, 24h changes, volume
- `/coins/trending` - Trending tokens
- `/onchain/networks/solana/pools` - GeckoTerminal pool data (liquidity, volume)
- `/simple/price` - Lightweight price checks

## Hackathon Submission

- **Track**: Long Tail: AI Agents with CoinGecko Data
- **Prize Pool**: $27,310 (1st: $3,000 + 1yr CoinGecko Lite API)
- **Deadline**: December 15, 2026
- **Submission Pack**: See [SUBMISSION.md](SUBMISSION.md) for description, demo script, and checklist.

## License

MIT License - see LICENSE file for details.

---

Built with ❤️ by [Swanix](https://github.com/Arindam5294) for the CoinGecko × Solana Hackathon.
