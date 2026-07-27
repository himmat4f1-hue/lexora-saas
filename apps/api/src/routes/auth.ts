import { Router, Request, Response } from 'express';
import { hash, compare } from 'bcryptjs';
import { sign, verify } from 'jsonwebtoken';
import { z } from 'zod';
import { prisma } from '../index.js';

const router = Router();

const signupSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  gender: z.string().optional(),
  birthDate: z.string().optional(),
  mobileNumber: z.string().optional()
});

const signinSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

router.post('/signup', async (req: Request, res: Response) => {
  try {
    const data = signupSchema.parse(req.body);

    const existingUser = await prisma.user.findUnique({
      where: { email: data.email }
    });

    if (existingUser) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'User with this email already exists'
        }
      });
    }

    const hashedPassword = await hash(data.password, 10);

    const user = await prisma.user.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: hashedPassword,
        gender: data.gender,
        birthDate: data.birthDate ? new Date(data.birthDate) : null,
        emailVerified: false
      }
    });

    res.status(201).json({
      message: 'User registered successfully',
      data: {
        userId: user.id,
        email: user.email
      }
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Validation error',
          details: error.errors
        }
      });
    }

    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to register user'
      }
    });
  }
});

router.post('/signin', async (req: Request, res: Response) => {
  try {
    const data = signinSchema.parse(req.body);

    const user = await prisma.user.findUnique({
      where: { email: data.email }
    });

    if (!user) {
      return res.status(401).json({
        error: {
          status: 401,
          message: 'Invalid credentials'
        }
      });
    }

    const isPasswordValid = await compare(data.password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        error: {
          status: 401,
          message: 'Invalid credentials'
        }
      });
    }

    if (!user.emailVerified) {
      return res.status(403).json({
        error: {
          status: 403,
          message: 'Please verify your email first'
        }
      });
    }

    const accessToken = sign(
      { sub: user.id, email: user.email },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    const refreshToken = sign(
      { sub: user.id },
      process.env.JWT_REFRESH_SECRET || 'refresh-secret',
      { expiresIn: '30d' }
    );

    res.json({
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName
        },
        accessToken,
        refreshToken,
        expiresIn: '7d'
      }
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Validation error',
          details: error.errors
        }
      });
    }

    res.status(500).json({
      error: {
        status: 500,
        message: 'Login failed'
      }
    });
  }
});

router.post('/refresh-token', async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Refresh token required'
        }
      });
    }

    const decoded = verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET || 'refresh-secret'
    ) as any;

    const newAccessToken = sign(
      { sub: decoded.sub },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Token refreshed',
      data: {
        accessToken: newAccessToken,
        refreshToken,
        expiresIn: '7d'
      }
    });
  } catch (error) {
    res.status(401).json({
      error: {
        status: 401,
        message: 'Invalid refresh token'
      }
    });
  }
});

router.post('/logout', async (req: Request, res: Response) => {
  try {
    res.json({
      message: 'Logout successful'
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Logout failed'
      }
    });
  }
});

export default router;
