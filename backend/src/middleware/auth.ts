import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthedRequest extends Request { adminId?: string }

export function signToken(adminId: string, secret: string) {
  return jwt.sign({ sub: adminId, role: 'admin' }, secret, { expiresIn: '8h' });
}

export function requireAdmin(secret: string) {
  return (req: AuthedRequest, res: Response, next: NextFunction) => {
    const h = req.headers.authorization ?? '';
    const token = h.startsWith('Bearer ') ? h.slice(7) : '';
    if (!token) return res.status(401).json({ error: 'Authentication required' });
    try {
      const p = jwt.verify(token, secret) as jwt.JwtPayload;
      if (p.role !== 'admin' || !p.sub) return res.status(403).json({ error: 'Forbidden' });
      req.adminId = String(p.sub);
      next();
    } catch {
      res.status(401).json({ error: 'Invalid or expired token' });
    }
  };
}
