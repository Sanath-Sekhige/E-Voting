import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import votingRoutes from './routes/Voting';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/voting', votingRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;