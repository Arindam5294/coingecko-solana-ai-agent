import axios, { AxiosInstance } from "axios";
import { logger } from "../utils/logger";

interface PoolData {
  id: string;
  name: string;
  base_token: { symbol: string; address: string };
  quote_token: { symbol: string; address: string };
  h24_volume_usd: number;
  reserve_in_usd: number;
  price_usd: number;
  transactions: { h24_buys: number; h24_sells: number };
}

export interface OnchainPoolData {
  id: string;
  name: string;
  baseSymbol: string;
  quoteSymbol: string;
  volume24hUsd: number;
  liquidityUsd: number;
  priceUsd: number;
  buySellRatio: number;
  securityScore: number;
}

export class GeckoTerminalClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: "https://api.geckoterminal.com/api/v2",
      timeout: 10000,
    });
  }

  async getSolanaPools(network: string = "solana"): Promise<OnchainPoolData[]> {
    try {
      const response = await this.client.get(`/networks/${network}/pools`, {
        params: {
          page: 1,
          sort: "h24_volume_usd",
          order: "desc",
          include: "base_token,quote_token",
          limit: 20,
        },
      });

      return response.data.data.map((pool: PoolData) => {
        const buys = pool.transactions?.h24_buys ?? 0;
        const sells = pool.transactions?.h24_sells ?? 0;
        const buySellRatio = sells > 0 ? buys / sells : 1;

        return {
          id: pool.id,
          name: pool.name,
          baseSymbol: pool.base_token.symbol,
          quoteSymbol: pool.quote_token.symbol,
          volume24hUsd: pool.h24_volume_usd ?? 0,
          liquidityUsd: pool.reserve_in_usd ?? 0,
          priceUsd: pool.price_usd ?? 0,
          buySellRatio,
          securityScore: this.calculateSecurityScore(pool),
        };
      });
    } catch (error) {
      logger.error("GeckoTerminal pool fetch failed", {
        error: error instanceof Error ? error.message : String(error),
      });
      return [];
    }
  }

  private calculateSecurityScore(pool: PoolData): number {
    let score = 0.5;
    const volume = pool.h24_volume_usd ?? 0;
    const liquidity = pool.reserve_in_usd ?? 0;

    if (liquidity > 100000) score += 0.2;
    if (liquidity > 500000) score += 0.15;
    if (liquidity > 1000000) score += 0.15;
    if (volume > 10000) score += 0.1;

    return Math.min(score, 1.0);
  }
}

export const geckoterminal = new GeckoTerminalClient();
