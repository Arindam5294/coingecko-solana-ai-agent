import OpenAI from "openai";
import { config } from "../utils/config";
import { logger } from "../utils/logger";
import { SYSTEM_PROMPT, buildAnalysisPrompt } from "./prompts";
import { AgentDecision, AgentAnalysisInput } from "./schemas";

export class AgentBrain {
  private openai: OpenAI;

  constructor() {
    if (!config.openai.apiKey) {
      throw new Error("OPENAI_API_KEY is required for the agent brain");
    }
    this.openai = new OpenAI({ apiKey: config.openai.apiKey });
  }

  /**
   * Analyze market and onchain data to make a trading decision
   */
  async analyze(input: AgentAnalysisInput): Promise<AgentDecision> {
    const prompt = buildAnalysisPrompt({
      marketData: input.marketData,
      onchainPools: input.onchainPools,
    });

    try {
      const completion = await this.openai.chat.completions.create({
        model: config.openai.model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: prompt },
        ],
        response_format: { type: "json_object" },
        temperature: 0.3,
      });

      const content = completion.choices[0]?.message?.content || "{}";
      const decision = JSON.parse(content) as AgentDecision;

      // Validate decision shape
      if (!decision.action || !["BUY", "SKIP"].includes(decision.action)) {
        throw new Error("Invalid decision action returned by AI");
      }

      logger.info("AI decision made", decision);
      return decision;
    } catch (error) {
      logger.error("AI analysis failed", {
        error: error instanceof Error ? error.message : String(error),
      });
      // Safe fallback
      return {
        action: "SKIP",
        reasoning: "Analysis failed - defaulting to skip",
        confidenceScore: 0,
        suggestedSizeSol: 0,
        suggestedSlippageBps: 100,
      };
    }
  }

  /**
   * Validate that a decision passes risk gates
   */
  validateDecision(decision: AgentDecision): boolean {
    if (decision.action === "SKIP") return false;
    if (decision.confidenceScore < config.agent.minConfidenceScore) return false;
    if (!decision.tokenMint) return false;
    if (decision.suggestedSizeSol > config.agent.maxPositionSizeSol) {
      logger.warn("Position size exceeds max allowed", decision);
      return false;
    }
    return true;
  }
}

export const brain = new AgentBrain();
