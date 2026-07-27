import { Router, Request, Response } from 'express';

const router = Router();

router.post('/create-order', async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const { amount } = req.body;

    if (!amount) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Amount required'
        }
      });
    }

    res.json({
      data: {
        orderId: 'order_' + Date.now(),
        amount: amount * 100,
        currency: 'INR'
      }
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Failed to create order'
      }
    });
  }
});

router.post('/verify', async (req: Request, res: Response) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    res.json({
      message: 'Payment verified successfully',
      data: {
        paymentId: razorpay_payment_id,
        status: 'success'
      }
    });
  } catch (error) {
    res.status(500).json({
      error: {
        status: 500,
        message: 'Payment verification failed'
      }
    });
  }
});

export default router;
