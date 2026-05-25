import mongoose from "mongoose";

const saleLogSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  productName: String,
  quantity: { type: Number, default: 1 },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model("SaleLog", saleLogSchema);