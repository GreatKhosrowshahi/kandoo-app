import { Router } from 'express';
import {
  getCharges,
  getCharge,
  createCharge,
  payCharge,
  updateCharge,
  deleteCharge,
  getFinancialStats
} from '../controllers/charge.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = Router();

router.use(protect);

router.get('/stats/financial', authorize('manager'), getFinancialStats);

router.route('/')
  .get(getCharges)
  .post(authorize('manager'), createCharge);

router.route('/:id')
  .get(getCharge)
  .put(authorize('manager'), updateCharge)
  .delete(authorize('manager'), deleteCharge);

router.put('/:id/pay', payCharge);

export default router;
