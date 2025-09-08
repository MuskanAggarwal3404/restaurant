import dotenv from "dotenv";
import express, { json } from 'express';
dotenv.config();
import cors from "cors";
import menuRoutes from "./routes/menuRoutes.js"
import orderRoutes from './routes/orderRoutes.js';
import cartRoutes from "./routes/cartRoutes.js";

const app = express();
const PORT=process.env.PORT || 5000;

const corsOptions = {
  origin: process.env.ORIGIN,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS","PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
};


app.use(express.json());
app.use(cors(corsOptions)); 
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use("/api/cart", cartRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
