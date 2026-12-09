import { CoinGeckoClient } from "../src/tools/coingecko";

describe("CoinGeckoClient", () => {
  const client = new CoinGeckoClient();

  it("should fetch Solana market data", async () => {
    const data = await client.getSolanaMarketData(5);
    expect(Array.isArray(data)).toBe(true);
    if (data.length > 0) {
      expect(data[0]).toHaveProperty("symbol");
      expect(data[0]).toHaveProperty("price");
      expect(data[0]).toHaveProperty("momentumScore");
    }
  }, 15000);

  it("should return empty array on API failure", async () => {
    // Force invalid base URL to trigger error
    const badClient = new (CoinGeckoClient as any)();
    // @ts-ignore - override for test
    badClient.client.defaults.baseURL = "https://invalid.coingecko.example";
    const data = await badClient.getSolanaMarketData(5);
    expect(data).toEqual([]);
  }, 15000);
});
