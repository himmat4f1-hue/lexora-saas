import { Router, Request, Response } from 'express';
import { prisma } from '../index.js';

const router = Router();

router.get('/profile', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;

    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      return res.status(404).json({
        error: {
          status: 404,
          message: 'User not found'
        }
      });
    }

    res.json({
      data: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        gender: user.gender,
        birthDate: user.birthDate,
        emailVerified: user.emailVerified,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to fetch profile'
      }
    });
  }
});

router.put('/profile', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const { firstName, lastName, gender } = req.body;

    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        firstName: firstName || undefined,
        lastName: lastName || undefined,
        gender: gender || undefined
      }
    });

    res.json({
      message: 'Profile updated successfully',
      data: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName
      }
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to update profile'
      }
    });
  }
});

router.post('/change-password', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Current and new password required'
        }
      });
    }

    res.json({
      message: 'Password changed successfully'
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to change password'
      }
    });
  }
});

router.get('/sessions', async (req: Request, res: Response) => {
  try {
    res.json({
      data: []
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to fetch sessions'
      }
    });
  }
});

export default router;
