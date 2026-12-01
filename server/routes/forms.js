import { Router } from 'express';
import { handleFormRequest } from '../lib/forms.js';
import { rateLimit } from '../middleware/rateLimit.js';

const router = Router();

router.post('/forms', rateLimit({ windowMs: 10 * 60 * 1000, max: 5 }), async (req, res) => {
  const { status, body } = await handleFormRequest(req.body);
  res.status(status).json(body);
});

export default router;
