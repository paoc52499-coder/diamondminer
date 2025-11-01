# 💎 DiamondMiner — $DIA Solana Token Starter

This is a static Solana dApp frontend for the **DiamondMiner** project — home of the **$DIA token**.

Website: [https://x.com/Diamonminer](https://x.com/Diamonminer)

## Features
- Connect Phantom wallet (devnet)
- Check your $DIA token balance for any mint
- Example script to create your own $DIA token on Solana devnet

## Quick Setup
1. Open `index.html` locally or deploy via Netlify / GitHub Pages.
2. Ensure your Phantom wallet is set to **Devnet**.
3. Paste a $DIA token mint address and check your balance.

## Create a Token (Devnet)
Use the included `create_token.sh` script with the Solana CLI and SPL Token tools.

```bash
solana config set --url https://api.devnet.solana.com
solana-keygen new --outfile ./devnet-keypair.json
solana config set --keypair ./devnet-keypair.json
solana airdrop 2
spl-token create-token
spl-token create-account <TOKEN_PUBKEY>
spl-token mint <TOKEN_PUBKEY> 1000000 <TOKEN_ACCOUNT_PUBKEY>
```
Use the generated mint address in the site input box to see your balance.

## ⚠️ Note
Use **devnet** only for testing. Don't use mainnet keys until audited and secured.
