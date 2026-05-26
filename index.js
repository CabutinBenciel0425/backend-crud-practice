import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import "dotenv/config";
import productRoutes from "./routes/product.route.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use("/api/products", productRoutes);

app.listen(3000, async () => {
  const conn = await mongoose.connect(process.env.MONGO_URI);
  console.log("You are connected: ", conn.connection.host);
});
