import { Router, Request, Response } from 'express';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;

    res.json({
      data: {
        balance: 5000,
        totalCredit: 10000,
        totalDebit: 5000,
        transactions: []
      }
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to fetch wallet'
      }
    });
  }
});

router.get('/transactions', async (req: Request, res: Response) => {
  try {
    res.json({
      data: [],
      pagination: {
        page: 1,
        limit: 10,
        total: 0
      }
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to fetch transactions'
      }
    });
  }
});

export default router;
