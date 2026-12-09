# CoinGecko × Solana AI Agent — Hackathon Submission Pack

Track: **Long Tail: AI Agents with CoinGecko Data**
Platform: **Superteam Earn** (Superteam × CoinGecko)
Deadline: **December 15, 2026**

---

## 1. Short Description (3 lines for the submission form)

- An autonomous AI agent that reads live CoinGecko Solana market data through GPT-4o-mini and decides when to act — no human in the loop.
- It fetches real-time prices, 24h moves, volume and liquidity from CoinGecko's market + GeckoTerminal onchain endpoints, then reasons over them with a structured, JSON-typed prompt.
- When it finds momentum or a value setup it executes the trade onchain via a Jupiter v6 swap on Solana, with slippage protection and position sizing built in.

## 2. Elevator Pitch (1 paragraph)

"CoinGecko × Solana AI Agent is a fully autonomous, LLM-driven trading and insights agent. It continuously pulls live Solana ecosystem data from CoinGecko (token prices, 24h change, volume, market cap) plus GeckoTerminal onchain pool liquidity, feeds it into a GPT-4o-mini brain with a strict JSON decision schema, and when it sees a real opportunity it executes a Jupiter swap directly on Solana mainnet. Everything — data, reasoning, and onchain action — happens in one loop, which makes it a genuine end-to-end demonstration of an agent using CoinGecko data to take real-world actions."

## 3. Demo Video Script (~2 minutes)

**Open (0:00-0:15)**
- Screen: repo README on GitHub. Narration:
  "This is an autonomous AI agent that uses CoinGecko data to trade on Solana. It reads live market data, reasons about it with an LLM, and executes real onchain swaps — fully by itself."

**Step 1 — Fetching CoinGecko data (0:15-0:40)**
- Show a short clip of `src/tools/coingecko.ts` calling `/coins/markets` and `/onchain/networks/solana/pools`.
- Narration: "First it pulls live Solana ecosystem tokens from CoinGecko — price, 24h change, volume, market cap — plus GeckoTerminal pool liquidity. No web UI, no human input. Pure API."

**Step 2 — AI reasoning (0:40-1:05)**
- Run the agent in a terminal (`npm run dev`), showing the agent printing the fetched market and then the AI decision JSON.
- Narration: "The GPT-4o-mini brain turns that raw data into a structured JSON decision: BUY or SKIP, with a token choice and reasoning. The output is validated against a strict schema before anything happens."

**Step 3 — Onchain execution (1:05-1:30)**
- Show the log logging the Jupiter quote then a Solscan transaction link.
- Narration: "When the decision is BUY, it sends the trade to Jupiter v6 — fetch quote, build swap transaction, sign with the wallet keypair, and broadcast. Here's the live transaction on Solscan."

**Close (1:30-2:00)**
- Screen: repo structure + tests passing.
- Narration: "Clean TypeScript, typed modules for data, brain and execution, and a passing test suite. CoinGecko data in, onchain action out — one autonomous loop. Thanks for watching."

## 4. Submission Checklist

- [ ] Short description (Section 1) pasted into the submission form
- [ ] Public repo link: https://github.com/Arindam5294/coingecko-solana-ai-agent
- [ ] Demo video uploaded (YouTube unlisted or drive link) using Section 3 script
- [ ] CoinGecko API key claimed (free claim window runs to Dec 12)
- [ ] Libraries/credits: CoinGecko API, Jupiter (AGR) API, Solana Web3.js, OpenAI GPT-4o-mini — all credited in README
- [ ] Confirm wallet private key is NOT in the repo or video (use .env only)
- [ ] Submitted before **Dec 15, 2026** deadline

## 5. Tech Stack (for the form)

- Typescript, Node.js
- Solana Web3.js
- Jupiter v6 Swap API
- CoinGecko API + GeckoTerminal onchain API
- OpenAI GPT-4o-mini
- Zod (decision schema validation)
- Jest (unit tests)
