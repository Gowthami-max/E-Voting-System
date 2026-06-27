const { ethers } = require("ethers");
require("dotenv").config();

// Local Hardhat RPC
const provider = new ethers.JsonRpcProvider(process.env.BLOCKCHAIN_RPC);

const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

// Replace with your actual compiled ABI later
const contractABI = [
  "function castVote(uint256 candidateId) public",
];

const contract = new ethers.Contract(
  process.env.CONTRACT_ADDRESS,
  contractABI,
  wallet
);

module.exports = contract;
