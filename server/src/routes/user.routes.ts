import { Router } from 'express';
import { User } from '../models/User.js';
import { protect, authorize, AuthRequest } from '../middleware/auth.js';
import { Response } from 'express';

const router = Router();

router.use(protect);

// Get all users (Manager only)
router.get('/', authorize('manager'), async (req: AuthRequest, res: Response) => {
  try {
    const { role } = req.query;
    
    const query: any = { 
      buildingId: req.user.buildingId,
      isActive: true
    };
    
    if (role) query.role = role;

    const users = await User.find(query)
      .select('-password')
      .populate('unitId', 'number floor')
      .sort({ name: 1 });

    res.json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get single user
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('buildingId', 'name address')
      .populate('unitId', 'number floor area');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'کاربر یافت نشد'
      });
    }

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
});

// Update user
router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    // Only managers can update others, residents can update themselves
    if (req.user.role !== 'manager' && req.params.id !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'دسترسی غیرمجاز'
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'کاربر یافت نشد'
      });
    }

    res.json({
      success: true,
      message: 'اطلاعات با موفقیت بروزرسانی شد',
      data: user
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Deactivate user (Manager only)
router.delete('/:id', authorize('manager'), async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'کاربر یافت نشد'
      });
    }

    res.json({
      success: true,
      message: 'کاربر با موفقیت غیرفعال شد'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
