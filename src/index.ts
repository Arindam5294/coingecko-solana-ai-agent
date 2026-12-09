import { coingecko } from "./tools/coingecko";
import { geckoterminal } from "./tools/geckoterminal";
import { brain } from "./agent/brain";
import { wallet, JupiterClient } from "./execution";
import { config } from "./utils/config";
import { logger } from "./utils/logger";
import { sleep } from "./utils/timing";

async function runAgentCycle() {
  logger.info("=== Starting agent cycle ===");

  // 1. Fetch market data
  const marketData = await coingecko.getSolanaMarketData();
  logger.info(`Fetched ${marketData.length} Solana tokens from CoinGecko`);

  // 2. Fetch onchain pool data
  const pools = await geckoterminal.getSolanaPools();
  logger.info(`Fetched ${pools.length} onchain pools from GeckoTerminal`);

  // 3. AI analysis
  const decision = await brain.analyze({
    marketData,
    onchainPools: pools,
    portfolio: { balance: await wallet.getBalance() },
  });

  logger.info("AI decision:", decision);

  // 4. Validate and execute
  if (brain.validateDecision(decision) && decision.tokenMint) {
    logger.info(`Executing ${decision.action} for ${decision.tokenSymbol}`);

    const jupiterClient = new JupiterClient(wallet.connection);
    const amountLamports = Math.floor(
      decision.suggestedSizeSol * 1_000_000_000
    );

    const quote = await jupiterClient.getQuote({
      inputMint: config.constants.SOL_MINT,
      outputMint: decision.tokenMint,
      amountInLamports: amountLamports,
      slippageBps: decision.suggestedSlippageBps,
    });

    const result = await jupiterClient.swap(quote, wallet.wallet);
    if (result.success) {
      logger.info("Trade executed!", { tx: result.txId });
    } else {
      logger.error("Trade failed", { error: result.error });
    }
  } else {
    logger.info("No trade this cycle (SKIP or below confidence threshold)");
  }
}

async function main() {
  logger.info("🚀 CoinGecko x Solana AI Agent starting...");
  logger.info(`Wallet address: ${wallet.publicKey.toString()}`);
  logger.info(`SOL balance: ${await wallet.getBalance()}`);

  // First run immediately
  await runAgentCycle();

  // Then loop
  while (true) {
    logger.info(`Next scan in ${config.agent.scanIntervalMs / 1000}s`);
    await sleep(config.agent.scanIntervalMs);
    await runAgentCycle();
  }
}

main().catch((error) => {
  logger.error("Fatal error", { error: String(error) });
  process.exit(1);
});
