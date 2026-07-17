import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from './db';
import { env } from './env';

// Claims issued by auth-service. phone/name ride along so core can maintain
// its local Profile without a synchronous call back to auth.
export interface JwtClaims {
  sub: string;
  role: 'STUDENT' | 'ADMIN';
  phone: string;
  name: string | null;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      auth?: JwtClaims;
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing bearer token' });
  }
  try {
    const claims = jwt.verify(header.slice(7), env.jwtSecret) as JwtClaims;
    req.auth = claims;
    // Keep the local profile replica fresh (identity + lastSeen). Fire-and-wait:
    // cheap single upsert; also what powers "active now" in the admin portal.
    prisma.profile
      .upsert({
        where: { userId: claims.sub },
        update: { phone: claims.phone, name: claims.name, role: claims.role, lastSeenAt: new Date() },
        create: { userId: claims.sub, phone: claims.phone, name: claims.name, role: claims.role },
      })
      .then(() => next())
      .catch(next);
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.auth?.role !== 'ADMIN') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}
