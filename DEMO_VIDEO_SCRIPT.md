# CoinGecko x Solana AI Agent — Demo Video Script
# Runtime: ~2 min | Format: screen recording + voiceover

---
## SCENE 1 — Intro (0:00–0:15)
**Visual:** Terminal opens, project name + repo bannered.
**Voiceover:**
"Meet the CoinGecko x Solana AI Agent — an autonomous agent that reads the live market through CoinGecko, decides with an LLM, and acts directly on Solana."

## SCENE 2 — Fetch market data (0:15–0:40)
**Visual:** Run `npx tsx src/index.ts`. Show live table of top Solana ecosystem tokens: price, 24h change, market cap, volume — pulled from CoinGecko.
**Voiceover:**
"First, the agent pulls real-time market data from the CoinGecko API — prices, momentum, volume across the Solana ecosystem."

## SCENE 3 — AI decision (0:40–1:10)
**Visual:** Show the AI decision JSON output: action "BUY", token symbol, reasoning text. Show the prompt in brain.ts.
**Voiceover:**
"Then the AI brain evaluates momentum and value setups and picks the strongest candidate — with full reasoning for every choice."

## SCENE 4 — Solana execution (1:10–1:45)
**Visual:** Show the Jupiter swap quote fetch, the signed VersionedTransaction, and the final tx hash link opening on Solscan.
**Voiceover:**
"Finally, the agent executes the action on-chain through Jupiter — signing a real transaction and settling it on Solana. The whole loop runs end to end."

## SCENE 5 — Close (1:45–2:00)
**Visual:** Repo file tree + README. Links overlay.
**Voiceover:**
"Live data in, human-level judgment, on-chain execution out. Powered by CoinGecko data and the Solana network."
