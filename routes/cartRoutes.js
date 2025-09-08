import express from "express";
import {
  addToCart,
  deleteCartItem,
  clearCart,
  getCartItems,
  incrementCartItem,
  decrementCartItem
} from "../controllers/cartController.js";
import { verifyKinde } from "../middlewares/verifyKinde.js";

const router = express.Router();

router.post("/", verifyKinde, addToCart);
router.get("/", verifyKinde, getCartItems);
router.delete("/:id", verifyKinde, deleteCartItem);
router.delete("/", verifyKinde, clearCart);
router.post("/increment/:id", verifyKinde, incrementCartItem);
router.post("/decrement/:id", verifyKinde, decrementCartItem);

export default router;
