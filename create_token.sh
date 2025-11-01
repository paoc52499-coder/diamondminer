#!/usr/bin/env bash
# DiamondMiner $DIA token creator (devnet)
set -e
solana config set --url https://api.devnet.solana.com
solana-keygen new --outfile ./devnet-keypair.json
solana config set --keypair ./devnet-keypair.json
solana airdrop 2
TOKEN_PUBKEY=$(spl-token create-token | awk '{print $3}')
echo "Token created: $TOKEN_PUBKEY"
TOKEN_ACCOUNT=$(spl-token create-account $TOKEN_PUBKEY | awk '{print $6}')
echo "Token account: $TOKEN_ACCOUNT"
spl-token mint $TOKEN_PUBKEY 1000000 $TOKEN_ACCOUNT
echo "Minted 1,000,000 $DIA tokens."
