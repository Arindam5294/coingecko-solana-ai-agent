import { GeckoTerminalClient } from "../src/tools/geckoterminal";
import axios from "axios";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("GeckoTerminalClient", () => {
  it("should map pool data correctly", async () => {
    mockedAxios.create.mockReturnValue({
      get: jest.fn().mockResolvedValue({
        data: {
          data: [
            {
              id: "solana_abc",
              name: "SOL/USDC",
              base_token: { symbol: "SOL", address: "xyz" },
              quote_token: { symbol: "USDC", address: "usdc" },
              h24_volume_usd: 500000,
              reserve_in_usd: 1000000,
              price_usd: 100,
              transactions: { h24_buys: 1000, h24_sells: 500 },
            },
          ],
        },
      }),
    } as any);

    const client = new GeckoTerminalClient();
    const pools = await client.getSolanaPools();

    expect(Array.isArray(pools)).toBe(true);
    expect(pools.length).toBe(1);
    expect(pools[0].baseSymbol).toBe("SOL");
    expect(pools[0].buySellRatio).toBe(2);
    expect(pools[0].securityScore).toBeGreaterThan(0.5);
  });
});
