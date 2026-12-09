import { GeckoTerminalClient } from "../src/tools/geckoterminal";

describe("GeckoTerminalClient", () => {
  const client = new GeckoTerminalClient();

  it("should fetch Solana pool data", async () => {
    const pools = await client.getSolanaPools();
    expect(Array.isArray(pools)).toBe(true);
    if (pools.length > 0) {
      expect(pools[0]).toHaveProperty("baseSymbol");
      expect(pools[0]).toHaveProperty("securityScore");
    }
  }, 15000);
});
