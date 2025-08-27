import { ethers } from "hardhat";

async function main(): Promise<void> {
    console.log("Deploying Voting contract...");
    
    // Get the contract factory
    const Voting = await ethers.getContractFactory("Voting");
    
    // Deploy the contract
    const voting = await Voting.deploy();
    
    // Wait for deployment to be mined
    await voting.waitForDeployment();
    
    // Get the deployed contract address
    const contractAddress: string = await voting.getAddress();
    
    console.log("\n=== COPY THIS TO YOUR .env FILE ===");
    console.log(`CONTRACT_ADDRESS=${contractAddress}`);
    console.log("RPC_URL=http://localhost:8545");
    
    // Get the deployer account info
    const [deployer] = await ethers.getSigners();
    console.log("Deployed by account:", deployer.address);
}

// Execute the main function
main().catch((error: Error) => {
    console.error("Deployment failed:", error);
    process.exitCode = 1;
});