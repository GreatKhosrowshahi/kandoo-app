import { Router } from 'express';
import { Unit } from '../models/Unit.js';
import { protect, authorize, AuthRequest } from '../middleware/auth.js';
import { Response } from 'express';

const router = Router();

router.use(protect);

// Get all units
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const query: any = { buildingId: req.user.buildingId };
    
    if (req.query.status) query.status = req.query.status;

    const units = await Unit.find(query)
      .populate('residentId', 'name phone')
      .sort({ floor: 1, number: 1 });

    res.json({
      success: true,
      count: units.length,
      data: units
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get single unit
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const unit = await Unit.findById(req.params.id)
      .populate('residentId', 'name phone avatar')
      .populate('buildingId', 'name address');

    if (!unit) {
      return res.status(404).json({
        success: false,
        message: 'واحد یافت نشد'
      });
    }

    res.json({
      success: true,
      data: unit
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Create unit (Manager only)
router.post('/', authorize('manager'), async (req: AuthRequest, res: Response) => {
  try {
    const unitData = {
      ...req.body,
      buildingId: req.user.buildingId
    };

    const unit = await Unit.create(unitData);

    res.status(201).json({
      success: true,
      message: 'واحد با موفقیت ایجاد شد',
      data: unit
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update unit (Manager only)
router.put('/:id', authorize('manager'), async (req: AuthRequest, res: Response) => {
  try {
    const unit = await Unit.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!unit) {
      return res.status(404).json({
        success: false,
        message: 'واحد یافت نشد'
      });
    }

    res.json({
      success: true,
      message: 'واحد با موفقیت بروزرسانی شد',
      data: unit
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Delete unit (Manager only)
router.delete('/:id', authorize('manager'), async (req: AuthRequest, res: Response) => {
  try {
    const unit = await Unit.findByIdAndDelete(req.params.id);

    if (!unit) {
      return res.status(404).json({
        success: false,
        message: 'واحد یافت نشد'
      });
    }

    res.json({
      success: true,
      message: 'واحد با موفقیت حذف شد'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
