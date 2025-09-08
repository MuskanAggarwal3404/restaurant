// scripts/setupSchema.js
import { databases } from '../utils/appwriteClient.js';

const databaseId = "restaurant";
const menuCollectionId = "menuItems";
const ordersCollectionId = "orders";
const cartCollectionId = "cart";


// const setupSchema = async () => {
//   try {
//     console.log("📦 Creating database and collections...");

//     // Check if database exists (try/catch since Appwrite SDK doesn't have check)
//     let db;
//     try {
//       db = await databases.get(databaseId);
//       console.log("✅ Database already exists.");
//     } catch {
//       db = await databases.create(databaseId, "Restaurant DB");
//       console.log("✅ Database created.");
//     }

//     // Helper function to check/create collection
//     const createCollectionIfNotExists = async (id, name) => {
//       try {
//         await databases.getCollection(databaseId, id);
//         console.log(`✅ Collection '${id}' already exists.`);
//       } catch {
//         await databases.createCollection(databaseId, id, name, []);
//         console.log(`✅ Collection '${id}' created.`);
//       }
//     };

//     await createCollectionIfNotExists(menuCollectionId, "Menu Items");
//     await createCollectionIfNotExists(ordersCollectionId, "Orders");
// await createCollectionIfNotExists(cartCollectionId, "Cart");

//     // Helper to create attribute if missing
//     const createAttributeSafe = async (type, collectionId, ...args) => {
//       try {
//         await databases[`create${type}Attribute`](databaseId, collectionId, ...args);
//         console.log(`✅ ${type} attribute '${args[0]}' created in ${collectionId}.`);
//       } catch (e) {
//         if (!e.message.includes("already exists")) console.error(e);
//       }
//     };

//     // Add attributes to 'menuItems'
//     await createAttributeSafe("String", menuCollectionId, "itemId", 100, true);
//     await createAttributeSafe("String", menuCollectionId, "name", 100, true);
//     await createAttributeSafe("Integer", menuCollectionId, "price", true);
//     await createAttributeSafe("String", menuCollectionId, "category", 50, true);
//     await createAttributeSafe("String", menuCollectionId, "imageUrl", 500, true);


//     // Add attributes to 'orders'
//     await createAttributeSafe("String", ordersCollectionId, "userId", 100, true);
//     await createAttributeSafe("String", ordersCollectionId, "items", 10000, true);
//     await createAttributeSafe("Datetime", ordersCollectionId, "timestamp", true);



//     await createAttributeSafe("String", cartCollectionId, "userId", 100, true);
//     await createAttributeSafe("String", cartCollectionId, "itemId", 10000, true);
//     await createAttributeSafe("Integer", cartCollectionId, "quantity", true);
//     await createAttributeSafe("String", cartCollectionId, "name", 100, true);
//     await createAttributeSafe("Integer", cartCollectionId, "price", true);
//     await createAttributeSafe("String", cartCollectionId, "category", 50, true);
//     await createAttributeSafe("String", cartCollectionId, "image", 500, true);

//     console.log("\n✅ Schema setup complete!");
//   } catch (err) {
//     console.error("❌ Setup failed:", err.message);
//   }
// };
// setupSchema();
export {databaseId,menuCollectionId,ordersCollectionId,cartCollectionId}

