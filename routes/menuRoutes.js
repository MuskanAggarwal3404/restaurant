import express from 'express';
import {authMiddleware} from "../middlewares/authMiddleware.js"
const router = express.Router();
import {
  getMenuItems,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem
} from '../controllers/menuController.js';

router.get('/', getMenuItems);
router.post('/', addMenuItem);
router.patch('/:id', updateMenuItem);
router.delete('/:id', deleteMenuItem);

export default router;