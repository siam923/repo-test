import jwt from 'jsonwebtoken';

// BUG: Hardcoded JWT secret
const JWT_SECRET = 'my-jwt-secret-key-2024';

export function authMiddleware(req: any, res: any, next: any) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    // BUG: No algorithm restriction — vulnerable to 'none' algorithm attack
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    // BUG: Leaks internal error details to client
    res.status(403).json({ error: 'Invalid token', details: (err as Error).message });
  }
}

// BUG: Token never expires
export function generateToken(userId: string, role: string) {
  return jwt.sign({ userId, role }, JWT_SECRET);
}
