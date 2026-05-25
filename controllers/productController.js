import Product from "../models/Product.js";
import SaleLog from "../models/SaleLog.js";

const DEFAULT_PRODUCTS = [
  "بوكيه", "مرايه", "هوايه هاند ميد", "هوايه خشب لصحاب العروسه",
  "شمسيه", "كوليه", "انسيال", "حلق", "نضاره",
  "روب 3 قطع (نوع 1)", "روب 3 قطع (نوع 2)", "روب 2 قطعه",
  "روب قطعه واحده", "طقم داخلي", "بصمه كتب كتاب",
  "سليبر", "روب عريس اسود", "مبخره"
];

export const seedProducts = async () => {
  for (const name of DEFAULT_PRODUCTS) {
    await Product.findOneAndUpdate(
      { name },
      { $setOnInsert: { name, quantity: 0 } },
      { upsert: true, new: true }
    );
  }
  console.log("✅ Products seeded");
};

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ name: 1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const sellProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "المنتج مش موجود" });
    if (product.quantity <= 0) return res.status(400).json({ message: "المخزون خلص" });
    product.quantity -= 1;
    await product.save();
    await SaleLog.create({ productId: product._id, productName: product.name, quantity: 1, date: new Date() });
    res.json({ product, message: "تم البيع ✅" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const restockProduct = async (req, res) => {
  try {
    const { quantity } = req.body;
    if (!quantity || quantity <= 0) return res.status(400).json({ message: "الكمية لازم تكون أكبر من 0" });
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $inc: { quantity } },
      { new: true }
    );
    if (!product) return res.status(404).json({ message: "المنتج مش موجود" });
    res.json({ product, message: `تمت إضافة ${quantity} للمخزون ✅` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const setQuantity = async (req, res) => {
  try {
    const { quantity } = req.body;
    if (quantity === undefined || quantity < 0) return res.status(400).json({ message: "كمية غير صحيحة" });
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { quantity },
      { new: true }
    );
    if (!product) return res.status(404).json({ message: "المنتج مش موجود" });
    res.json({ product, message: `تم تعديل الكمية إلى ${quantity} ✅` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addProduct = async (req, res) => {
  try {
    const { name, quantity } = req.body;
    if (!name || name.trim() === "") return res.status(400).json({ message: "اسم المنتج مطلوب" });
    const existing = await Product.findOne({ name: name.trim() });
    if (existing) return res.status(400).json({ message: "المنتج ده موجود بالفعل" });
    const product = await Product.create({ name: name.trim(), quantity: quantity || 0 });
    res.json({ product, message: "تمت إضافة المنتج ✅" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getSaleLogs = async (req, res) => {
  try {
    const { date, from, to } = req.query;
    let filter = {};
    if (from && to) {
      const start = new Date(from); start.setHours(0, 0, 0, 0);
      const end = new Date(to); end.setHours(23, 59, 59, 999);
      filter.date = { $gte: start, $lte: end };
    } else if (date) {
      const start = new Date(date); start.setHours(0, 0, 0, 0);
      const end = new Date(date); end.setHours(23, 59, 59, 999);
      filter.date = { $gte: start, $lte: end };
    }
    const logs = await SaleLog.find(filter).sort({ date: -1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const cancelSale = async (req, res) => {
  try {
    const log = await SaleLog.findById(req.params.logId);
    if (!log) return res.status(404).json({ message: "العملية مش موجودة" });
    await Product.findByIdAndUpdate(log.productId, { $inc: { quantity: log.quantity } });
    await SaleLog.findByIdAndDelete(req.params.logId);
    res.json({ message: "تم إلغاء البيع ورجوع الكمية ✅" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};