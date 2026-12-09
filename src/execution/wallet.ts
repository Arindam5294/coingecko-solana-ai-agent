import { Connection, Keypair, PublicKey, LAMPORTS_PER_SOL } from "@solana/web3.js";
import bs58 from "bs58";
import { config } from "../utils/config";
import { logger } from "../utils/logger";

export class WalletManager {
  public connection: Connection;
  public wallet: Keypair;
  public publicKey: PublicKey;

  constructor() {
    this.connection = new Connection(config.solana.rpcUrl, "confirmed");

    if (!config.solana.walletPrivateKey) {
      throw new Error("WALLET_PRIVATE_KEY is required in .env");
    }

    const secretKey = bs58.decode(config.solana.walletPrivateKey);
    this.wallet = Keypair.fromSecretKey(secretKey);
    this.publicKey = this.wallet.publicKey;
  }

  async getBalance(): Promise<number> {
    try {
      const lamports = await this.connection.getBalance(this.publicKey);
      return lamports / LAMPORTS_PER_SOL;
    } catch (error) {
      logger.error("Failed to fetch SOL balance", {
        error: error instanceof Error ? error.message : String(error),
      });
      return 0;
    }
  }

  async getTokenAccounts(): Promise<unknown> {
    try {
      const accounts = await this.connection.getParsedTokenAccountsByOwner(
        this.publicKey,
        { programId: new PublicKey("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA") }
      );
      return accounts.value.map((acc) => ({
        mint: acc.account.data.parsed.info.mint,
        amount: acc.account.data.parsed.info.tokenAmount.uiAmount,
        symbol: acc.account.data.parsed.info.mint,
      }));
    } catch (error) {
      logger.error("Failed to fetch token accounts", { error });
      return [];
    }
  }
}

export const wallet = new WalletManager();
