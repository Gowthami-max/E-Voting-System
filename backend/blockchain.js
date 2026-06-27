const { ethers } = require("ethers");
require("dotenv").config();

// Connect to local blockchain
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

// Wallet (Account #0)
const wallet = new ethers.Wallet(
  process.env.PRIVATE_KEY,
  provider
);

// Contract ABI
const abi = [
  "function vote(uint256 candidateId)",
  "function getVotes(uint256 candidateId) view returns (uint256)",
  "function getWinner() view returns (uint256, string, uint256)"
];

// Contract instance
const contract = new ethers.Contract(
  process.env.CONTRACT_ADDRESS,
  abi,
  wallet
);

// Cast vote on blockchain
async function castVoteOnChain() {
  const tx = await contract.vote();
  const receipt = await tx.wait(); // wait ONLY once

  return {
    txHash: tx.hash,
    blockNumber: receipt.blockNumber,
    gasUsed: receipt.gasUsed.toString()
  };
}

// Get vote count
async function getVoteCount() {
  const count = await contract.voteCount();
  return count.toString();
}

module.exports = { castVoteOnChain, getVoteCount };