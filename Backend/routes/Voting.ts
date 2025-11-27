import express from 'express';
import { contract } from '../middleware/blockchain';

const router = express.Router();

// POST /api/voting/vote - Cast a vote
router.post('/vote', async (req, res) => {
  try {
    const { candidateId } = req.body;
    
    // Call smart contract vote function
    const tx = await contract.vote(candidateId);
    
    // Wait for transaction to be mined
    const receipt = await tx.wait();
    
    res.json({
      success: true,
      message: 'Vote cast successfully',
      transactionHash: receipt.hash
    });

  } catch (error: any) {
    console.error('Vote error:', error);
    res.status(500).json({
      error: 'Failed to cast vote',
      message: error.message
    });
  }
});

export default router;