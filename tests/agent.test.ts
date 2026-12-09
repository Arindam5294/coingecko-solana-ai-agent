import { AgentBrain } from "../src/agent/brain";

describe("AgentBrain", () => {
  it("should have singleton instance", () => {
    expect(AgentBrain).toBeDefined();
  });

  it("should validate decisions correctly", () => {
    // Create brain bypassing constructor (no API key needed for validation)
    const brain: any = Object.create(AgentBrain.prototype);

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
        tokenMint: "So11111111111111111111111111111111111111112",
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
        confidenceScore: 0.5,
        suggestedSizeSol: 0.01,
        suggestedSlippageBps: 100,
      })
    ).toBe(false);
  });
});
