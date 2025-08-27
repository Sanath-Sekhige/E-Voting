import { ethers } from 'ethers';
import * as dotenv from 'dotenv';

dotenv.config();

// Updated ABI for your Voting contract (including the missing helper functions)
const VOTING_ABI = [
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "name": "candidates",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "id",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "name",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "voteCount",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_candidateId",
        "type": "uint256"
      }
    ],
    "name": "vote",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "name": "votes",
    "outputs": [
      {
        "internalType": "address",
        "name": "voter",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "candidateId",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  // Added missing helper functions
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_candidateId",
        "type": "uint256"
      }
    ],
    "name": "getCandidate",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getTotalVotes",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

// Environment variables you need to set
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const RPC_URL = process.env.RPC_URL || 'http://localhost:8545'; // Default to local Hardhat network
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

const provider = new ethers.JsonRpcProvider(RPC_URL);

if (!PRIVATE_KEY) {
  throw new Error('PRIVATE_KEY environment variable is not set.');
}

const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

if (!CONTRACT_ADDRESS) {
  throw new Error('CONTRACT_ADDRESS environment variable is not set.');
}

export const contract = new ethers.Contract(CONTRACT_ADDRESS, VOTING_ABI, wallet);

// Helper function to display all candidates
export async function displayAllCandidates(): Promise<void> {
  try {
    console.log('\n=== ALL CANDIDATES ===');
    
    // Assuming candidates have IDs 1, 2, 3 based on your constructor
    const candidateIds = [1, 2, 3];
    
    for (const id of candidateIds) {
      console.log(`\n--- Candidate ${id} Information ---`);
      const [candidateId, name, voteCount] = await contract.getCandidate(id);
      
      console.log(`ID: ${candidateId.toString()}`);
      console.log(`Name: ${name}`);
      console.log(`Vote Count: ${voteCount.toString()}`);
      console.log('----------------------------------------');
    }
  } catch (error) {
    console.error('Error fetching candidates:', error);
  }
}

// Helper function to display total votes
export async function displayTotalVotes(): Promise<void> {
  try {
    console.log('\n--- Total Votes Information ---');
    const totalVotes = await contract.getTotalVotes();
    console.log(`Total votes cast: ${totalVotes.toString()}`);
    console.log('-------------------------------');
  } catch (error) {
    console.error('Error fetching total votes:', error);
  }
}