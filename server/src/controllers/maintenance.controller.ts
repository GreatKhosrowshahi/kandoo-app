import { Response } from 'express';
import { Maintenance } from '../models/Maintenance.js';
import { AuthRequest } from '../middleware/auth.js';

// @desc    Get all maintenance requests
// @route   GET /api/maintenance
export const getMaintenanceRequests = async (req: AuthRequest, res: Response) => {
  try {
    const { status, category } = req.query;
    
    const query: any = { buildingId: req.user.buildingId };
    
    if (req.user.role === 'resident' && req.user.unitId) {
      query.unitId = req.user.unitId;
    }
    
    if (status) query.status = status;
    if (category) query.category = category;

    const requests = await Maintenance.find(query)
      .populate('unitId', 'number floor')
      .populate('submittedBy', 'name phone')
      .populate('assignedTo', 'name phone')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: requests.length,
      data: requests
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single maintenance request
// @route   GET /api/maintenance/:id
export const getMaintenanceRequest = async (req: AuthRequest, res: Response) => {
  try {
    const request = await Maintenance.findById(req.params.id)
      .populate('unitId', 'number floor')
      .populate('submittedBy', 'name phone avatar')
      .populate('assignedTo', 'name phone')
      .populate('buildingId', 'name address');

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'درخواست یافت نشد'
      });
    }

    res.json({
      success: true,
      data: request
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create maintenance request
// @route   POST /api/maintenance
export const createMaintenanceRequest = async (req: AuthRequest, res: Response) => {
  try {
    const requestData = {
      ...req.body,
      buildingId: req.user.buildingId,
      unitId: req.user.unitId,
      submittedBy: req.user._id
    };

    const request = await Maintenance.create(requestData);

    res.status(201).json({
      success: true,
      message: 'درخواست با موفقیت ثبت شد',
      data: request
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update maintenance request status
// @route   PUT /api/maintenance/:id/status
export const updateMaintenanceStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { status, resolvedNote } = req.body;

    const request = await Maintenance.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'درخواست یافت نشد'
      });
    }

    request.status = status;
    
    if (status === 'resolved') {
      request.resolvedAt = new Date();
      request.resolvedNote = resolvedNote;
    }

    await request.save();

    res.json({
      success: true,
      message: 'وضعیت با موفقیت بروزرسانی شد',
      data: request
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Assign maintenance request (Manager only)
// @route   PUT /api/maintenance/:id/assign
export const assignMaintenance = async (req: AuthRequest, res: Response) => {
  try {
    const { assignedTo } = req.body;

    const request = await Maintenance.findByIdAndUpdate(
      req.params.id,
      { 
        assignedTo,
        status: assignedTo ? 'in_progress' : 'new'
      },
      { new: true }
    );

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'درخواست یافت نشد'
      });
    }

    res.json({
      success: true,
      message: 'درخواست با موفقیت تخصیص داده شد',
      data: request
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete maintenance request
// @route   DELETE /api/maintenance/:id
export const deleteMaintenanceRequest = async (req: AuthRequest, res: Response) => {
  try {
    const request = await Maintenance.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'درخواست یافت نشد'
      });
    }

    // Only allow deletion by submitter or manager
    if (
      req.user.role !== 'manager' &&
      request.submittedBy.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'دسترسی غیرمجاز'
      });
    }

    await request.deleteOne();

    res.json({
      success: true,
      message: 'درخواست با موفقیت حذف شد'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
