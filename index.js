import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import productRoutes from "./routes/productRoutes.js";
import { login } from "./controllers/authController.js";
import { seedProducts } from "./controllers/productController.js";

dotenv.config();

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
  .then(async () => {
    console.log("✅ DB Connected");
    await seedProducts();
  })
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("API is working 🚀");
});

app.post("/login", login);
app.use("/products", productRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

export default app;