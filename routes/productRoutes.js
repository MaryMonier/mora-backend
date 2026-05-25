import express from "express";
import {
  getProducts, sellProduct, restockProduct,
  setQuantity, addProduct, getSaleLogs, cancelSale
} from "../controllers/productController.js";
import { verifyToken, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.use(verifyToken);

// متاح للكل
router.get("/logs", getSaleLogs);
router.get("/", getProducts);
router.patch("/sell/:id", sellProduct);

// admin بس
router.patch("/restock/:id", adminOnly, restockProduct);
router.post("/", adminOnly, addProduct);
router.patch("/setqty/:id", adminOnly, setQuantity);
router.delete("/cancelsale/:logId", adminOnly, cancelSale);

export default router;