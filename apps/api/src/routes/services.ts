import { Router, Request, Response } from 'express';
import { prisma } from '../index.js';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const services = [
      { id: '1', name: 'PDF Split', category: 'pdf', isPremium: false },
      { id: '2', name: 'PDF Merge', category: 'pdf', isPremium: false },
      { id: '3', name: 'Image Resize', category: 'image', isPremium: false },
      { id: '4', name: 'OCR', category: 'ai', isPremium: true },
      { id: '5', name: 'Translation', category: 'ai', isPremium: true }
    ];

    res.json({
      data: services
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to fetch services'
      }
    });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const service = {
      id,
      name: 'Sample Service',
      category: 'utility',
      isPremium: false,
      description: 'Service description'
    };

    res.json({
      data: service
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to fetch service'
      }
    });
  }
});

router.post('/:id/use', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const { id } = req.params;

    res.status(201).json({
      message: 'Service usage recorded',
      data: {
        orderId: 'order_' + Date.now(),
        serviceId: id,
        status: 'completed'
      }
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to use service'
      }
    });
  }
});

export default router;
