import { Response } from 'express';
import { Announcement } from '../models/Announcement.js';
import { AuthRequest } from '../middleware/auth.js';

// @desc    Get all announcements
// @route   GET /api/announcements
export const getAnnouncements = async (req: AuthRequest, res: Response) => {
  try {
    const query: any = { 
      buildingId: req.user.buildingId,
      isActive: true
    };

    // Filter by target audience
    if (req.user.role === 'resident') {
      query.targetAudience = { $in: ['all', 'residents'] };
    } else if (req.user.role === 'manager') {
      query.targetAudience = { $in: ['all', 'managers'] };
    }

    const announcements = await Announcement.find(query)
      .populate('authorId', 'name role')
      .sort({ createdAt: -1 });

    // Add isRead flag for current user
    const announcementsWithReadStatus = announcements.map(ann => ({
      ...ann.toObject(),
      isRead: ann.readBy.some(id => id.toString() === req.user._id.toString())
    }));

    res.json({
      success: true,
      count: announcementsWithReadStatus.length,
      data: announcementsWithReadStatus
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single announcement
// @route   GET /api/announcements/:id
export const getAnnouncement = async (req: AuthRequest, res: Response) => {
  try {
    const announcement = await Announcement.findById(req.params.id)
      .populate('authorId', 'name role avatar')
      .populate('buildingId', 'name address');

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'اعلان یافت نشد'
      });
    }

    res.json({
      success: true,
      data: {
        ...announcement.toObject(),
        isRead: announcement.readBy.some(id => id.toString() === req.user._id.toString())
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create announcement (Manager only)
// @route   POST /api/announcements
export const createAnnouncement = async (req: AuthRequest, res: Response) => {
  try {
    const announcementData = {
      ...req.body,
      buildingId: req.user.buildingId,
      authorId: req.user._id
    };

    const announcement = await Announcement.create(announcementData);

    res.status(201).json({
      success: true,
      message: 'اعلان با موفقیت ایجاد شد',
      data: announcement
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Mark announcement as read
// @route   PUT /api/announcements/:id/read
export const markAsRead = async (req: AuthRequest, res: Response) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'اعلان یافت نشد'
      });
    }

    // Add user to readBy if not already read
    if (!announcement.readBy.includes(req.user._id)) {
      announcement.readBy.push(req.user._id);
      await announcement.save();
    }

    res.json({
      success: true,
      message: 'اعلان به عنوان خوانده شده علامت‌گذاری شد'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update announcement (Manager only)
// @route   PUT /api/announcements/:id
export const updateAnnouncement = async (req: AuthRequest, res: Response) => {
  try {
    const announcement = await Announcement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'اعلان یافت نشد'
      });
    }

    res.json({
      success: true,
      message: 'اعلان با موفقیت بروزرسانی شد',
      data: announcement
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete announcement (Manager only)
// @route   DELETE /api/announcements/:id
export const deleteAnnouncement = async (req: AuthRequest, res: Response) => {
  try {
    const announcement = await Announcement.findByIdAndDelete(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'اعلان یافت نشد'
      });
    }

    res.json({
      success: true,
      message: 'اعلان با موفقیت حذف شد'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
