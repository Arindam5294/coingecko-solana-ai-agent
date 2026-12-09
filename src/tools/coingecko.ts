import axios, { AxiosInstance } from "axios";
import { config } from "../utils/config";
import { logger } from "../utils/logger";

interface CoinGeckoToken {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  total_volume: number;
  high_24h: number;
  low_24h: number;
}

export interface MarketData {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume: number;
  high24h: number;
  low24h: number;
  momentumScore: number;
}

export class CoinGeckoClient {
  private client: AxiosInstance;
  private headers: Record<string, string>;

  constructor() {
    this.headers = config.coingecko.apiKey
      ? { "x-cg-demo-api-key": config.coingecko.apiKey }
      : {};
    this.client = axios.create({
      baseURL: config.coingecko.baseUrl,
      timeout: 10000,
      headers: this.headers,
    });
  }

  async getSolanaMarketData(perPage: number = 20): Promise<MarketData[]> {
    try {
      const response = await this.client.get("/coins/markets", {
        params: {
          vs_currency: "usd",
          category: "solana-ecosystem",
          order: "market_cap_desc",
          per_page: perPage,
          page: 1,
          sparkline: false,
        },
      });

      return response.data.map((token: CoinGeckoToken) => {
        const momentumScore = this.calculateMomentum(token);
        return {
          id: token.id,
          symbol: token.symbol.toUpperCase(),
          name: token.name,
          price: token.current_price,
          change24h: token.price_change_percentage_24h ?? 0,
          marketCap: token.market_cap,
          volume: token.total_volume,
          high24h: token.high_24h,
          low24h: token.low_24h,
          momentumScore,
        };
      });
    } catch (error) {
      logger.error("CoinGecko market data fetch failed", {
        error: error instanceof Error ? error.message : String(error),
      });
      return [];
    }
  }

  async getTrendingTokens(): Promise<string[]> {
    try {
      const response = await this.client.get("/search/trending");
      return response.data.coins.map((c: { item: { id: string } }) => c.item.id);
    } catch (error) {
      logger.error("Failed to fetch trending tokens", { error });
      return [];
    }
  }

  private calculateMomentum(token: CoinGeckoToken): number {
    const priceChange = token.price_change_percentage_24h ?? 0;
    const volume = token.total_volume ?? 0;
    const marketCap = token.market_cap ?? 0;
    const volumeRatio = marketCap > 0 ? volume / marketCap : 0;

    let score = 0;
    if (priceChange > 0) score += Math.min(priceChange / 10, 1);
    if (volumeRatio > 0.1) score += 0.2;
    if (volumeRatio > 0.5) score += 0.3;

    return Math.min(score, 1.5);
  }
}

export const coingecko = new CoinGeckoClient();
