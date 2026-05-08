import { ethers } from 'ethers';

export async function hashProductData(data: Record<string, unknown>): Promise<string> {
  const content = JSON.stringify(data);
  return ethers.keccak256(ethers.toUtf8Bytes(content));
}

export async function registerOnChain(productId: string, manufacturer: string, metadata: string): Promise<{ txHash: string; tokenId: string }> {
  const contentHash = await hashProductData({ productId, manufacturer, metadata, timestamp: Date.now() });

  // Production: call smart contract
  // const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
  // const tx = await contract.registerProduct(contentHash);
  // const receipt = await tx.wait();

  return {
    txHash: `0x${contentHash.slice(2, 10)}...${contentHash.slice(-8)}`,
    tokenId: Math.floor(Math.random() * 1000000).toString(),
  };
}

export async function recordTransferOnChain(productId: string, from: string, to: string, location: string): Promise<string> {
  const contentHash = await hashProductData({ productId, from, to, location, timestamp: Date.now() });

  return `0x${contentHash.slice(2, 10)}...${contentHash.slice(-8)}`;
}
