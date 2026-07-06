import { Router } from 'express';
import {
  getAnnouncements,
  getAnnouncement,
  createAnnouncement,
  markAsRead,
  updateAnnouncement,
  deleteAnnouncement
} from '../controllers/announcement.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = Router();

router.use(protect);

router.route('/')
  .get(getAnnouncements)
  .post(authorize('manager'), createAnnouncement);

router.route('/:id')
  .get(getAnnouncement)
  .put(authorize('manager'), updateAnnouncement)
  .delete(authorize('manager'), deleteAnnouncement);

router.put('/:id/read', markAsRead);

export default router;
