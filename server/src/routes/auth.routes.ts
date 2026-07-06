import { Router } from 'express';
import { sendOTP, verifyOTP, firebaseLogin, register, getMe } from '../controllers/auth.controller.js';
import { protect } from '../middleware/auth.js';
import { otpLimiter, authLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/send-otp', otpLimiter, sendOTP);
router.post('/verify-otp', authLimiter, verifyOTP);
router.post('/firebase-login', authLimiter, firebaseLogin);
router.post('/register', register);
router.get('/me', protect, getMe);

export default router;
