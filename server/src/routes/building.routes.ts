import { Router } from 'express';
import { Building } from '../models/Building.js';
import { protect, authorize, AuthRequest } from '../middleware/auth.js';
import { Response } from 'express';

const router = Router();

router.use(protect);

// Get all buildings (Manager only)
router.get('/', authorize('manager'), async (req: AuthRequest, res: Response) => {
  try {
    const buildings = await Building.find({ isActive: true })
      .populate('managerId', 'name phone')
      .sort({ name: 1 });

    res.json({
      success: true,
      count: buildings.length,
      data: buildings
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get single building
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const building = await Building.findById(req.params.id)
      .populate('managerId', 'name phone avatar');

    if (!building) {
      return res.status(404).json({
        success: false,
        message: 'ساختمان یافت نشد'
      });
    }

    res.json({
      success: true,
      data: building
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Create building (Manager only)
router.post('/', authorize('manager'), async (req: AuthRequest, res: Response) => {
  try {
    const buildingData = {
      ...req.body,
      managerId: req.user._id
    };

    const building = await Building.create(buildingData);

    res.status(201).json({
      success: true,
      message: 'ساختمان با موفقیت ایجاد شد',
      data: building
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update building (Manager only)
router.put('/:id', authorize('manager'), async (req: AuthRequest, res: Response) => {
  try {
    const building = await Building.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!building) {
      return res.status(404).json({
        success: false,
        message: 'ساختمان یافت نشد'
      });
    }

    res.json({
      success: true,
      message: 'ساختمان با موفقیت بروزرسانی شد',
      data: building
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
