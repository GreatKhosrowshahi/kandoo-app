import rateLimit from 'express-rate-limit';

// General API rate limiter
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per windowMs
  message: 'تعداد درخواست‌های شما از حد مجاز گذشته است. لطفاً بعداً تلاش کنید.',
  standardHeaders: true,
  legacyHeaders: false,
});

// Auth endpoints rate limiter (stricter)
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // 10 requests per windowMs
  message: 'تلاش‌های زیاد برای احراز هویت. لطفاً 15 دقیقه صبر کنید.',
  standardHeaders: true,
  legacyHeaders: false,
});

// OTP rate limiter (very strict)
export const otpLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 3, // 3 OTP requests per minute
  message: 'تعداد درخواست‌های ارسال کد تأیید از حد مجاز گذشته است. لطفاً یک دقیقه صبر کنید.',
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: false,
});
