import { Router, Request, Response } from 'express';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const plans = [
      {
        id: '1',
        name: 'Free',
        monthlyPrice: 0,
        monthlyCredits: 100,
        storageLimit: 1000
      },
      {
        id: '2',
        name: 'Pro',
        monthlyPrice: 499,
        monthlyCredits: 1000,
        storageLimit: 5000
      },
      {
        id: '3',
        name: 'Enterprise',
        monthlyPrice: 1999,
        monthlyCredits: 10000,
        storageLimit: 50000
      }
    ];

    res.json({
      data: plans
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to fetch plans'
      }
    });
  }
});

router.get('/subscription/current', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;

    res.json({
      data: {
        id: 'sub_1',
        plan: 'Free',
        status: 'active',
        currentCredits: 100,
        usedCredits: 20
      }
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to fetch subscription'
      }
    });
  }
});

export default router;
