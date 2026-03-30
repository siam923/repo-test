import { Router } from 'express';
import { User } from '../models/user.js';
import { generateToken } from '../middleware/auth.js';

const router = Router();

// Register — BUG: Stores password in plain text (no bcrypt)
router.post('/register', async (req, res) => {
  try {
    const { email, name, password } = req.body;

    // BUG: No input validation at all
    const user = await User.create({ email, name, password });

    const token = generateToken(user._id.toString(), user.role);
    // BUG: Returns password in response
    res.status(201).json({ user, token });
  } catch (err: any) {
    // BUG: Exposes full error stack to client
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  // BUG: Plain text password comparison (no bcrypt.compare)
  if (user.password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = generateToken(user._id.toString(), user.role);
  res.json({ token });
});

export default router;
