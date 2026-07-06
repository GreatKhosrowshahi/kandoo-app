import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { AuthRequest } from '../middleware/auth.js';

const generateToken = (id: string): string => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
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

    // در حالت واقعی، اینجا OTP ارسال میشه
    // برای demo، هر OTP پذیرفته میشه

    res.json({
      success: true,
      message: 'کد تایید ارسال شد',
      data: {
        phone,
        expiresIn: 120 // 2 minutes
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Verify OTP and login
// @route   POST /api/auth/verify-otp
export const verifyOTP = async (req: Request, res: Response) => {
  try {
    const { phone, otp, role } = req.body;

    if (!phone || !otp || !role) {
      return res.status(400).json({
        success: false,
        message: 'اطلاعات ناقص است'
      });
    }

    // در production باید OTP چک بشه
    // برای demo، هر OTP پذیرفته میشه

    const user = await User.findOne({ phone, role, isActive: true })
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
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Register new user (only managers can do this)
// @route   POST /api/auth/register
export const register = async (req: Request, res: Response) => {
  try {
    const { name, phone, password, role, buildingId, unitId } = req.body;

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
