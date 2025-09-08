// services/appwriteService.js
import { databases, ID, Query } from '../utils/appwriteClient.js';
import { databaseId,menuCollectionId,ordersCollectionId } from '../scripts/schema.js';

const DB_ID = databaseId;


//Menu
export const getAllMenuItems = async () => {
  const result= await databases.listDocuments(DB_ID,menuCollectionId );
  // console.log(result)
  return result;
};

export const createMenuItem = async (data) => {

  const result= await databases.createDocument(DB_ID, menuCollectionId, ID.unique(), data);
 return result;
};

export const editMenuItem = async (id, data) => {
  try {
    // console.log("🛠️ Calling updateDocument with:", id, data);
    const result = await databases.updateDocument(DB_ID, menuCollectionId, id, data);
    // console.log("✅ Update successful:", result);
    return result;
  } catch (error) {
    console.error("❌ Appwrite update failed:", error.message);
    throw error; // let controller handle the 500 response
  }
};

export const removeMenuItem = async (id) => {
  return await databases.deleteDocument(DB_ID, menuCollectionId, id);
};



//Orders
export const PlaceOrdersaveOrderHistory = async ({  userId,items, timestamp }) => {
  return await databases.createDocument(DB_ID, ordersCollectionId, ID.unique(), {
    userId,
    items,  
    timestamp,
  });
};

export const getOrdersHistoryForUser = async (userId) => {
  const allDocs = await databases.listDocuments(
      DB_ID,
      ordersCollectionId
    );

    const userOrders = allDocs.documents.filter(
      (doc) => doc.userId === userId
    );

    const formattedOrders = userOrders.map((doc) => ({
      $id: doc.$id,
      userId: doc.userId,
      items: JSON.parse(doc.items), // ✅ parse it before sending
      timestamp: doc.timestamp,
    }));

    return formattedOrders;
  
};

export const deleteHistoryAllOrders =async(userId)=>{
  const allDocs = await databases.listDocuments(DB_ID, ordersCollectionId);
    const userOrders = allDocs.documents.filter((doc) => doc.userId === userId);

    return await Promise.all(
      userOrders.map((doc) =>
        databases.deleteDocument(DB_ID, ordersCollectionId, doc.$id)
      )
    );
} 

export const deleteHistoryOneOrder=async(userId,orderId)=>{
    const doc = await databases.getDocument(DB_ID, ordersCollectionId, orderId);
    if (doc.userId !== userId) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }
    return await databases.deleteDocument(DB_ID, ordersCollectionId, orderId);
} 