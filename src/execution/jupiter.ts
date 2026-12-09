import axios from "axios";
import {
  Connection,
  Keypair,
  VersionedTransaction,
  LAMPORTS_PER_SOL,
} from "@solana/web3.js";
import { config } from "../utils/config";
import { logger } from "../utils/logger";

export interface SwapQuoteParams {
  inputMint: string;
  outputMint: string;
  amountInLamports: number;
  slippageBps?: number;
}

export interface SwapResult {
  success: boolean;
  txId?: string;
  error?: string;
  inputAmount?: number;
  outputAmount?: number;
  priceImpactPct?: number;
}

export class JupiterClient {
  private baseUrl: string;
  private connection: Connection;

  constructor(connection: Connection) {
    this.baseUrl = config.jupiter.baseUrl;
    this.connection = connection;
  }

  /**
   * Fetch a quote for a token swap
   */
  async getQuote(params: SwapQuoteParams) {
    const { inputMint, outputMint, amountInLamports, slippageBps } = params;

    try {
      const response = await axios.get(`${this.baseUrl}/quote`, {
        params: {
          inputMint,
          outputMint,
          amount: amountInLamports,
          slippageBps: slippageBps ?? config.agent.slippageBps,
        },
      });
      return response.data;
    } catch (error) {
      logger.error("Jupiter quote failed", {
        error: error instanceof Error ? error.message : String(error),
      });
      throw new Error("Failed to fetch Jupiter quote");
    }
  }

  /**
   * Execute a swap on Solana
   */
  async swap(
    quoteResponse: any,
    wallet: Keypair
  ): Promise<SwapResult> {
    try {
      const swapResponse = await axios.post(`${this.baseUrl}/swap`, {
        quoteResponse,
        userPublicKey: wallet.publicKey.toString(),
        wrapAndUnwrapSol: true,
        dynamicComputeUnitLimit: true,
        prioritizationFeeLamports: "auto",
      });

      if (!swapResponse.data?.swapTransaction) {
        throw new Error("No swap transaction returned from Jupiter");
      }

      const swapTransactionBuf = Buffer.from(
        swapResponse.data.swapTransaction,
        "base64"
      );
      const transaction = VersionedTransaction.deserialize(swapTransactionBuf);
      transaction.sign([wallet]);

      const rawTransaction = transaction.serialize();
      const txid = await this.connection.sendRawTransaction(rawTransaction, {
        skipPreflight: false,
        maxRetries: 3,
        preflightCommitment: "confirmed",
      });

      // Wait for confirmation
      await this.connection.confirmTransaction(txid, "confirmed");

      logger.info("Swap executed successfully", { txid });

      return {
        success: true,
        txId: txid,
        inputAmount: quoteResponse.inAmount / LAMPORTS_PER_SOL,
        outputAmount: quoteResponse.outAmount,
        priceImpactPct: quoteResponse.priceImpactPct,
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      logger.error("Swap execution failed", { error: message });
      return { success: false, error: message };
    }
  }
}

export const jupiter = (connection: Connection) => new JupiterClient(connection);
