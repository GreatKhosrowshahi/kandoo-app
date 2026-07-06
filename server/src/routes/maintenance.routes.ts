import { Router } from 'express';
import {
  getMaintenanceRequests,
  getMaintenanceRequest,
  createMaintenanceRequest,
  updateMaintenanceStatus,
  assignMaintenance,
  deleteMaintenanceRequest
} from '../controllers/maintenance.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = Router();

router.use(protect);

router.route('/')
  .get(getMaintenanceRequests)
  .post(createMaintenanceRequest);

router.route('/:id')
  .get(getMaintenanceRequest)
  .delete(deleteMaintenanceRequest);

router.put('/:id/status', updateMaintenanceStatus);
router.put('/:id/assign', authorize('manager'), assignMaintenance);

export default router;
