import express from 'express';
import { connectDB } from './utils/db.js';
import taskRouter from './routes/tasks.js';
import authRouter from './routes/auth.js';
import { authMiddleware } from './middleware/auth.js';

const app = express();
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/tasks', authMiddleware, taskRouter);

connectDB().then(() => {
  app.listen(3000, () => console.log('Server running on port 3000'));
});
