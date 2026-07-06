import { Response } from 'express';
import { Charge } from '../models/Charge.js';
import { AuthRequest } from '../middleware/auth.js';

// @desc    Get all charges (with filters)
// @route   GET /api/charges
export const getCharges = async (req: AuthRequest, res: Response) => {
  try {
    const { status, unitId, month } = req.query;
    
    const query: any = { buildingId: req.user.buildingId };
    
    if (req.user.role === 'resident' && req.user.unitId) {
      query.unitId = req.user.unitId;
    }
    
    if (status) query.status = status;
    if (unitId) query.unitId = unitId;
    if (month) query.month = month;

    const charges = await Charge.find(query)
      .populate('unitId', 'number floor')
      .sort({ dueDate: -1 });

    res.json({
      success: true,
      count: charges.length,
      data: charges
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single charge
// @route   GET /api/charges/:id
export const getCharge = async (req: AuthRequest, res: Response) => {
  try {
    const charge = await Charge.findById(req.params.id)
      .populate('unitId', 'number floor residentId')
      .populate('buildingId', 'name address');

    if (!charge) {
      return res.status(404).json({
        success: false,
        message: 'شارژ یافت نشد'
      });
    }

    // Check access
    if (req.user.role === 'resident' && charge.unitId.toString() !== req.user.unitId?.toString()) {
      return res.status(403).json({
        success: false,
        message: 'دسترسی غیرمجاز'
      });
    }

    res.json({
      success: true,
      data: charge
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new charge (Manager only)
// @route   POST /api/charges
export const createCharge = async (req: AuthRequest, res: Response) => {
  try {
    const chargeData = {
      ...req.body,
      buildingId: req.user.buildingId
    };

    const charge = await Charge.create(chargeData);

    res.status(201).json({
      success: true,
      message: 'شارژ با موفقیت ایجاد شد',
      data: charge
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Pay charge
// @route   PUT /api/charges/:id/pay
export const payCharge = async (req: AuthRequest, res: Response) => {
  try {
    const { paymentMethod, transactionId } = req.body;

    const charge = await Charge.findById(req.params.id);

    if (!charge) {
      return res.status(404).json({
        success: false,
        message: 'شارژ یافت نشد'
      });
    }

    // Check if already paid
    if (charge.status === 'paid') {
      return res.status(400).json({
        success: false,
        message: 'این شارژ قبلاً پرداخت شده است'
      });
    }

    charge.status = 'paid';
    charge.paidDate = new Date();
    charge.paymentMethod = paymentMethod;
    charge.transactionId = transactionId;

    await charge.save();

    res.json({
      success: true,
      message: 'پرداخت با موفقیت انجام شد',
      data: charge
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update charge (Manager only)
// @route   PUT /api/charges/:id
export const updateCharge = async (req: AuthRequest, res: Response) => {
  try {
    const charge = await Charge.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!charge) {
      return res.status(404).json({
        success: false,
        message: 'شارژ یافت نشد'
      });
    }

    res.json({
      success: true,
      message: 'شارژ با موفقیت بروزرسانی شد',
      data: charge
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete charge (Manager only)
// @route   DELETE /api/charges/:id
export const deleteCharge = async (req: AuthRequest, res: Response) => {
  try {
    const charge = await Charge.findByIdAndDelete(req.params.id);

    if (!charge) {
      return res.status(404).json({
        success: false,
        message: 'شارژ یافت نشد'
      });
    }

    res.json({
      success: true,
      message: 'شارژ با موفقیت حذف شد'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get financial statistics (Manager only)
// @route   GET /api/charges/stats/financial
export const getFinancialStats = async (req: AuthRequest, res: Response) => {
  try {
    const buildingId = req.user.buildingId;

    // Total income (paid charges)
    const paidCharges = await Charge.find({ buildingId, status: 'paid' });
    const totalIncome = paidCharges.reduce((sum, charge) => sum + charge.amount, 0);

    // Pending charges
    const pendingCharges = await Charge.find({ buildingId, status: 'pending' });
    const pendingAmount = pendingCharges.reduce((sum, charge) => sum + charge.amount, 0);

    // Overdue charges
    const overdueCharges = await Charge.find({ buildingId, status: 'overdue' });
    const overdueAmount = overdueCharges.reduce((sum, charge) => sum + charge.amount, 0);

    // Collection rate
    const totalCharges = await Charge.countDocuments({ buildingId });
    const paidCount = paidCharges.length;
    const collectionRate = totalCharges > 0 ? Math.round((paidCount / totalCharges) * 100) : 0;

    res.json({
      success: true,
      data: {
        totalIncome,
        pendingAmount,
        overdueAmount,
        collectionRate,
        paidCount,
        pendingCount: pendingCharges.length,
        overdueCount: overdueCharges.length,
        totalCount: totalCharges
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
