import { databases, ID, Query } from "../utils/appwriteClient.js";
import {
  databaseId,
  cartCollectionId,
  menuCollectionId,
} from "../scripts/schema.js";

// 🔼 Add to Cart
export const addToCart = async (req, res) => {
  const userId = req.user.sub;
  const item = req.body;
  if (!item.itemId) {
    return res.status(400).json({ error: "Missing itemId" });
  }

  try {
    const cartItems = await databases.listDocuments(
      databaseId,
      cartCollectionId,
      [Query.equal("userId", userId), Query.equal("itemId", item.itemId)]
    );

    if (cartItems.total > 0) {
      const existing = cartItems.documents[0];

      const updated = await databases.updateDocument(
        databaseId,
        cartCollectionId,
        existing.$id,
        { quantity: existing.quantity + 1 }
      );

      return res.status(200).json(updated);
    }

    const newItem = await databases.createDocument(
      databaseId,
      cartCollectionId,
      ID.unique(),
      {
        userId,
        itemId: item.itemId,
        name: item.name,
        image: item.imageUrl,
        price: item.price,
        quantity: item.quantity || 1,
        category: item.category,
      }
    );

    res.status(201).json(newItem);
  } catch (err) {
    console.error("Error adding to cart:", err.message);
    res.status(500).json({ error: "Failed to add to cart" });
  }
};

// ✅ Get Cart Items
export const getCartItems = async (req, res) => {
  const userId = req.user.sub;

  try {
    const cartRes = await databases.listDocuments(
      databaseId,
      cartCollectionId,
      [Query.equal("userId", userId)]
    );
    // console.log(cartRes);
    const detailed = await Promise.all(
      cartRes.documents.map((cartItem) => {
        return {
          ...cartItem,
          cartId:cartItem.$id          // ...add more fields as needed
        };
      })
    );
    res.status(200).json(detailed);
  } catch (err) {
    console.error("Error getting cart:", err.message);
    res.status(500).json({ error: "Failed to fetch cart" });
  }
};
// 🟢 Delete Single Item
export const deleteCartItem = async (req, res) => {
  const userId = req.user.sub;
  const itemId = req.params.id;

  try {
    const doc = await databases.getDocument(
      databaseId,
      cartCollectionId,
      itemId
    );
    if (doc.userId !== userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await databases.deleteDocument(databaseId, cartCollectionId, itemId);
    res.status(200).json({ message: "Item removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🟢 Clear Cart
export const clearCart = async (req, res) => {
  const userId = req.user.sub;

  try {
    const docs = await databases.listDocuments(databaseId, cartCollectionId, [
      Query.equal("userId", userId),
    ]);

    await Promise.all(
      docs.documents.map((doc) =>
        databases.deleteDocument(databaseId, cartCollectionId, doc.$id)
      )
    );

    res.json({ message: "Cart cleared" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const incrementCartItem = async (req, res) => {
  const userId = req.user.sub;
  const cartId = req.params.id;

  try {
    const item = await databases.getDocument(
      databaseId,
      cartCollectionId,
      cartId
    );

    if (item.userId !== userId) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const updated = await databases.updateDocument(
      databaseId,
      cartCollectionId,
      cartId,
      {
        quantity: item.quantity + 1,
      }
    );

    res.status(200).json(updated);
  } catch (err) {
    console.error("Increment error:", err.message);
    res.status(500).json({ error: "Failed to increment item" });
  }
};

export const decrementCartItem = async (req, res) => {
  const userId = req.user.sub;
  const cartId = req.params.id;

  try {
    const item = await databases.getDocument(
      databaseId,
      cartCollectionId,
      cartId
    );

    if (item.userId !== userId) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    if (item.quantity <= 1) {
      await databases.deleteDocument(databaseId, cartCollectionId, cartId);
      return res.status(200).json({ message: "Item removed from cart" });
    }

    const updated = await databases.updateDocument(
      databaseId,
      cartCollectionId,
      cartId,
      {
        quantity: item.quantity - 1,
      }
    );

    res.status(200).json(updated);
  } catch (err) {
    console.error("Decrement error:", err.message);
    res.status(500).json({ error: "Failed to decrement item" });
  }
};
