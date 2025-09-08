import express from 'express';
import { verifyKinde } from "../middlewares/verifyKinde.js";
const router = express.Router();
import {
  placeOrderAndSaveOrderHistory,
  getUserOrders,
  deleteAllOrdersForUser,
  deleteOneOrderById
} from '../controllers/orderController.js';

router.post('/',verifyKinde, placeOrderAndSaveOrderHistory);
router.get('/',verifyKinde, getUserOrders);
router.delete("/deleteall", verifyKinde, deleteAllOrdersForUser);
router.delete("/:orderId", verifyKinde, deleteOneOrderById);

export default router;