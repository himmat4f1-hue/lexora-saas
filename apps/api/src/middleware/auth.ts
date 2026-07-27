import { Request, Response, NextFunction } from 'express';
import { verify } from 'jsonwebtoken';

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: {
          status: 401,
          message: 'Missing or invalid authorization header'
        }
      });
    }

    const token = authHeader.substring(7);

    const decoded = verify(
      token,
      process.env.JWT_SECRET || 'secret'
    ) as any;

    (req as any).userId = decoded.sub;
    next();
  } catch (error) {
    res.status(401).json({
      error: {
        status: 401,
        message: 'Invalid or expired token'
      }
    });
  }
};

export const authorize = (requiredRole: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const userRole = (req as any).userRole;

      if (userRole !== requiredRole) {
        return res.status(403).json({
          error: {
            status: 403,
            message: 'Insufficient permissions'
          }
        });
      }

      next();
    } catch (error) {
      res.status(403).json({
        error: {
          status: 403,
          message: 'Authorization failed'
        }
      });
    }
  };
};

export const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  try {
    const isAdmin = (req as any).isAdmin;

    if (!isAdmin) {
      return res.status(403).json({
        error: {
          status: 403,
          message: 'Admin access required'
        }
      });
    }

    next();
  } catch (error) {
    res.status(403).json({
      error: {
        status: 403,
        message: 'Admin check failed'
      }
    });
  }
};
