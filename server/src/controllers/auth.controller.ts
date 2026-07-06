import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { AuthRequest } from '../middleware/auth.js';
import { verifyFirebaseToken } from '../config/firebase.js';

const generateToken = (id: string): string => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
};

// Temporary OTP storage (در production باید از Redis استفاده کنید)
const otpStore = new Map<string, { otp: string; expiresAt: number; attempts: number }>();

// Generate 6-digit OTP
const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// @desc    Request OTP / Login with phone
// @route   POST /api/auth/send-otp
export const sendOTP = async (req: Request, res: Response) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({
        success: false,
        message: 'شماره تلفن الزامی است'
      });
    }

    // Validate Iranian phone number format
    const phoneRegex = /^09\d{9}$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({
        success: false,
        message: 'فرمت شماره تلفن نامعتبر است'
      });
    }

    // Check if user exists
    const userExists = await User.findOne({ phone, isActive: true });
    
    if (!userExists) {
      return res.status(404).json({
        success: false,
        message: 'کاربری با این شماره تلفن یافت نشد. لطفاً با مدیر ساختمان تماس بگیرید.'
      });
    }

    // Generate OTP
    const otp = generateOTP();
    const expiresAt = Date.now() + 2 * 60 * 1000; // 2 minutes

    // Store OTP
    otpStore.set(phone, { otp, expiresAt, attempts: 0 });

    // در production، OTP را از طریق SMS ارسال کنید
    console.log(`🔐 OTP for ${phone}: ${otp}`);

    // TODO: ارسال SMS واقعی
    // await sendSMS(phone, `کد تأیید کندو: ${otp}`);

    res.json({
      success: true,
      message: 'کد تأیید ارسال شد',
      data: {
        phone,
        expiresIn: 120, // seconds
        // فقط برای development
        ...(process.env.NODE_ENV === 'development' && { otp })
      }
    });
  } catch (error: any) {
    console.error('Send OTP error:', error);
    res.status(500).json({
      success: false,
      message: 'خطا در ارسال کد تأیید'
    });
  }
};

// @desc    Verify OTP and login
// @route   POST /api/auth/verify-otp
export const verifyOTP = async (req: Request, res: Response) => {
  try {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({
        success: false,
        message: 'شماره تلفن و کد تأیید الزامی است'
      });
    }

    // Get stored OTP
    const storedData = otpStore.get(phone);

    if (!storedData) {
      return res.status(400).json({
        success: false,
        message: 'کد تأیید منقضی شده یا نامعتبر است. لطفاً دوباره درخواست دهید.'
      });
    }

    // Check expiration
    if (Date.now() > storedData.expiresAt) {
      otpStore.delete(phone);
      return res.status(400).json({
        success: false,
        message: 'کد تأیید منقضی شده است. لطفاً دوباره درخواست دهید.'
      });
    }

    // Check attempts
    if (storedData.attempts >= 3) {
      otpStore.delete(phone);
      return res.status(429).json({
        success: false,
        message: 'تلاش‌های نامو فق زیاد. لطفاً مجدداً کد تأیید درخواست دهید.'
      });
    }

    // Verify OTP
    if (storedData.otp !== otp) {
      storedData.attempts++;
      return res.status(400).json({
        success: false,
        message: 'کد تأیید نادرست است',
        remainingAttempts: 3 - storedData.attempts
      });
    }

    // OTP verified, delete from store
    otpStore.delete(phone);

    // Find user
    const user = await User.findOne({ phone, isActive: true })
      .populate('buildingId', 'name address')
      .populate('unitId', 'number floor');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'کاربر یافت نشد'
      });
    }

    const token = generateToken(user._id.toString());

    res.json({
      success: true,
      message: 'ورود موفقیت‌آمیز',
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          phone: user.phone,
          role: user.role,
          building: user.buildingId,
          unit: user.unitId,
          avatar: user.avatar
        }
      }
    });
  } catch (error: any) {
    console.error('Verify OTP error:', error);
    res.status(500).json({
      success: false,
      message: 'خطا در تأیید کد'
    });
  }
};

// @desc    Login with Firebase Phone Auth
// @route   POST /api/auth/firebase-login
export const firebaseLogin = async (req: Request, res: Response) => {
  try {
    const { firebaseToken } = req.body;

    if (!firebaseToken) {
      return res.status(400).json({
        success: false,
        message: 'توکن Firebase الزامی است'
      });
    }

    // Verify Firebase token
    const decodedToken = await verifyFirebaseToken(firebaseToken);

    if (!decodedToken) {
      return res.status(401).json({
        success: false,
        message: 'توکن نامعتبر است'
      });
    }

    const phone = decodedToken.phone_number;

    if (!phone) {
      return res.status(400).json({
        success: false,
        message: 'شماره تلفن در توکن یافت نشد'
      });
    }

    // Find or create user
    let user = await User.findOne({ phone, isActive: true })
      .populate('buildingId', 'name address')
      .populate('unitId', 'number floor');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'کاربری با این شماره تلفن یافت نشد. لطفاً با مدیر ساختمان تماس بگیرید.'
      });
    }

    const token = generateToken(user._id.toString());

    res.json({
      success: true,
      message: 'ورود موفقیت‌آمیز',
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          phone: user.phone,
          role: user.role,
          building: user.buildingId,
          unit: user.unitId,
          avatar: user.avatar
        }
      }
    });
  } catch (error: any) {
    console.error('Firebase login error:', error);
    res.status(500).json({
      success: false,
      message: 'خطا در احراز هویت'
    });
  }
};

// @desc    Register new user (only managers can do this)
// @route   POST /api/auth/register
export const register = async (req: Request, res: Response) => {
  try {
    const { name, phone, password, role, buildingId, unitId } = req.body;

    // Validate required fields
    if (!name || !phone || !password || !role || !buildingId) {
      return res.status(400).json({
        success: false,
        message: 'تمام فیلدهای الزامی را پر کنید'
      });
    }

    // Check if user exists
    const existingUser = await User.findOne({ phone });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'این شماره تلفن قبلاً ثبت شده است'
      });
    }

    const user = await User.create({
      name,
      phone,
      password,
      role,
      buildingId,
      unitId
    });

    const token = generateToken(user._id.toString());

    res.status(201).json({
      success: true,
      message: 'ثبت‌نام موفقیت‌آمیز',
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          phone: user.phone,
          role: user.role
        }
      }
    });
  } catch (error: any) {
    console.error('Register error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate('buildingId', 'name address')
      .populate('unitId', 'number floor');

    res.json({
      success: true,
      data: user
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Cleanup expired OTPs every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [phone, data] of otpStore.entries()) {
    if (now > data.expiresAt) {
      otpStore.delete(phone);
    }
  }
}, 5 * 60 * 1000);
