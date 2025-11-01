import { Connection, clusterApiUrl, PublicKey } from 'https://cdn.jsdelivr.net/npm/@solana/web3.js@1.78.0/+esm';
import { getAssociatedTokenAddress } from 'https://cdn.jsdelivr.net/npm/@solana/spl-token@0.4.9/+esm';

const connectBtn = document.getElementById('connectBtn');
const walletInfo = document.getElementById('walletInfo');
const pubkeyEl = document.getElementById('pubkey');
const checkBalBtn = document.getElementById('checkBalBtn');
const mintInput = document.getElementById('mintInput');
const balanceResult = document.getElementById('balanceResult');

let provider = null;
let currentPublicKey = null;
const connection = new Connection(clusterApiUrl('devnet'), 'confirmed');

function getProvider() {
  if ('solana' in window) {
    const anyWindow = window;
    const provider = anyWindow.solana;
    if (provider.isPhantom) return provider;
  }
  return null;
}

connectBtn.addEventListener('click', async () => {
  provider = getProvider();
  if (!provider) {
    alert('Phantom wallet not found. Please install Phantom and try again.');
    return;
  }
  try {
    const resp = await provider.connect();
    currentPublicKey = resp.publicKey;
    pubkeyEl.textContent = currentPublicKey.toString();
    walletInfo.classList.remove('hidden');
    connectBtn.textContent = 'Connected';
  } catch (err) {
    console.error(err);
    alert('Connection failed: ' + err.message);
  }
});

checkBalBtn.addEventListener('click', async () => {
  balanceResult.textContent = '';
  const mintAddr = mintInput.value.trim();
  if (!mintAddr) { balanceResult.textContent = 'Enter a token mint address.'; return; }
  try {
    const mintPubkey = new PublicKey(mintAddr);
    const ata = await getAssociatedTokenAddress(mintPubkey, currentPublicKey);
    const account = await connection.getTokenAccountBalance(ata).catch(()=>null);
    if (!account) {
      balanceResult.textContent = 'No $DIA token account found for this mint.';
      return;
    }
    balanceResult.textContent = account.value.uiAmountString + ' $DIA';
  } catch (err) {
    console.error(err);
    balanceResult.textContent = 'Error: ' + err.message;
  }
});
