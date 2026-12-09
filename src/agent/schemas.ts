export type Action = "BUY" | "SKIP";

export interface AgentDecision {
  action: Action;
  tokenSymbol?: string;
  tokenMint?: string;
  reasoning: string;
  confidenceScore: number;
  suggestedSizeSol: number;
  suggestedSlippageBps: number;
  [key: string]: unknown; // index signature for logging
}

export interface AgentAnalysisInput {
  marketData: unknown[];
  onchainPools: unknown[];
  portfolio: unknown;
}
