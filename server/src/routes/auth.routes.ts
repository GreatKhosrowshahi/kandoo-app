import { Router } from 'express';
import { sendOTP, verifyOTP, register, getMe } from '../controllers/auth.controller.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/send-otp', sendOTP);
router.post('/verify-otp', verifyOTP);
router.post('/register', register);
router.get('/me', protect, getMe);

export default router;
