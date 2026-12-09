import { AgentBrain } from "../src/agent/brain";

describe("AgentBrain", () => {
  it("should validate decisions correctly", () => {
    const brain = new (AgentBrain as any)(); // bypass API key check

    expect(
      brain.validateDecision({
        action: "SKIP",
        reasoning: "no trade",
        confidenceScore: 0.9,
        suggestedSizeSol: 0.01,
        suggestedSlippageBps: 100,
      })
    ).toBe(false);

    expect(
      brain.validateDecision({
        action: "BUY",
        tokenMint: "abc123",
        reasoning: "good momentum",
        confidenceScore: 0.8,
        suggestedSizeSol: 0.01,
        suggestedSlippageBps: 100,
      })
    ).toBe(true);

    expect(
      brain.validateDecision({
        action: "BUY",
        tokenMint: "abc123",
        reasoning: "low confidence",
        confidenceScore: 0.5, // below 0.7 threshold
        suggestedSizeSol: 0.01,
        suggestedSlippageBps: 100,
      })
    ).toBe(false);
  });
});
