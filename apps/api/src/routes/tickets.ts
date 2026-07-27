import { Router, Request, Response } from 'express';

const router = Router();

router.post('/', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const { subject, category, priority, description } = req.body;

    res.status(201).json({
      message: 'Ticket created',
      data: {
        id: 'ticket_' + Date.now(),
        ticketNumber: 'TKT-' + Math.random().toString().slice(2, 12),
        subject,
        status: 'open',
        priority
      }
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to create ticket'
      }
    });
  }
});

router.get('/', async (req: Request, res: Response) => {
  try {
    res.json({
      data: []
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to fetch tickets'
      }
    });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    res.json({
      data: {
        id,
        ticketNumber: 'TKT-123',
        subject: 'Sample ticket',
        description: 'Sample description',
        status: 'open',
        priority: 'medium',
        replies: []
      }
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to fetch ticket'
      }
    });
  }
});

router.post('/:id/reply', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    res.status(201).json({
      message: 'Reply added',
      data: {
        id: 'reply_' + Date.now(),
        message,
        isAdminReply: false,
        createdAt: new Date()
      }
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to add reply'
      }
    });
  }
});

export default router;
