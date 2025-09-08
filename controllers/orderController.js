import {
  databaseId,
  ordersCollectionId,
} from "../scripts/schema.js";

import {
  PlaceOrdersaveOrderHistory,
  getOrdersHistoryForUser,
  deleteHistoryOneOrder,
  deleteHistoryAllOrders
} from "../services/appwriteService.js";

import { databases } from "../utils/appwriteClient.js";

// ✅ 1. Place an order
export const placeOrderAndSaveOrderHistory = async (req, res) => {
  try {
    const userId = req.user.sub;
    const items = req.body;
    // console.log(items)

    if (!userId || !items || !Array.isArray(items)) {
      return res.status(400).json({ error: "Invalid data" });
    }

    const allValid = items.every(
      (item) =>
        item.name && item.price && item.category && item.image && item.quantity
    );

    if (!allValid) {
      return res.status(400).json({ error: "Invalid item structure" });
    }

    const result = await PlaceOrdersaveOrderHistory({
      userId,
      items: JSON.stringify(items),
      timestamp: new Date().toISOString(),
    });

    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ 2. Get all orders for the current user
export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.sub;
    const orders = await getOrdersHistoryForUser(userId);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ 3. Delete all orders for current user
export const deleteAllOrdersForUser = async (req, res) => {
  const userId = req.user.sub; 
  try {
    const result=await deleteHistoryAllOrders(userId)
    console.log(result)
    res.status(200).json({ success: true, message: "All orders deleted for user" });
  } catch (err) {
    console.error("Error deleting all orders:", err.message);
    res.status(500).json({ success: false, message: "Failed to delete orders" });
  }
};

// ✅ 4. Delete one order by ID (only if it belongs to the user)
export const deleteOneOrderById = async (req, res) => {
  const userId = req.user.sub;
  const orderId = req.params.orderId;
  
  try {  
    const result=await deleteHistoryOneOrder(userId,orderId);
    // console.log(result)
    res.status(200).json({ success: true, message: "Order deleted" });
  } catch (err) {
    console.error("Error deleting order:", err.message);
    res.status(500).json({ success: false, message: "Failed to delete order" });
  }
};
