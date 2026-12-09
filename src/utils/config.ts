import dotenv from "dotenv";
dotenv.config();

export const config = {
  solana: {
    rpcUrl: process.env.SOLANA_RPC_URL || "https://api.mainnet-beta.solana.com",
    walletPrivateKey: process.env.WALLET_PRIVATE_KEY || "",
  },
  coingecko: {
    apiKey: process.env.COINGECKO_API_KEY || "",
    baseUrl: "https://api.coingecko.com/api/v3",
  },
  openai: {
    apiKey: process.env.OPENAI_API_KEY || "",
    model: "gpt-4o-mini",
  },
  jupiter: {
    baseUrl: process.env.JUPITER_API_URL || "https://quote-api.jup.ag/v6",
  },
  agent: {
    scanIntervalMs: parseInt(process.env.SCAN_INTERVAL_MS || "300000"), // 5 min default
    maxPositionSizeSol: parseFloat(process.env.MAX_POSITION_SIZE_SOL || "0.01"),
    slippageBps: parseInt(process.env.SLIPPAGE_BPS || "100"),
    minConfidenceScore: parseFloat(process.env.MIN_CONFIDENCE_SCORE || "0.7"),
  },
  constants: {
    SOL_MINT: "So11111111111111111111111111111111111111112",
    USDC_MINT: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
  },
} as const;

export type Config = typeof config;
