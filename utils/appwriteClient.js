// utils/appwriteClient.js
import dotenv from "dotenv";
import { Client, Databases, ID, Query } from 'node-appwrite';
dotenv.config();

const client = new Client()
  .setEndpoint(process.env.APPWRITE_ENDPOINT)
  .setProject(process.env.APPWRITE_PROJECT_ID)
  .setKey(process.env.APPWRITE_API_KEY); // Use only in secure backend

const databases = new Databases(client);

export { client, databases, ID, Query };
