import { CoinGeckoClient } from "../src/tools/coingecko";
import axios from "axios";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("CoinGeckoClient", () => {
  it("should map market data response correctly", async () => {
    mockedAxios.create.mockReturnValue({
      get: jest.fn().mockResolvedValue({
        data: [
          {
            id: "bonk",
            symbol: "bonk",
            name: "Bonk",
            current_price: 0.00001,
            price_change_percentage_24h: 5.5,
            market_cap: 1000000,
            total_volume: 200000,
            high_24h: 0.000012,
            low_24h: 0.000009,
          },
        ],
      }),
    } as any);

    const client = new CoinGeckoClient();
    const data = await client.getSolanaMarketData(5);

    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBe(1);
    expect(data[0].symbol).toBe("BONK");
    expect(data[0].momentumScore).toBeGreaterThan(0);
  });

  it("should return empty array on API failure", async () => {
    mockedAxios.create.mockReturnValue({
      get: jest.fn().mockRejectedValue(new Error("network error")),
    } as any);

    const client = new CoinGeckoClient();
    const data = await client.getSolanaMarketData(5);
    expect(data).toEqual([]);
  });
});
