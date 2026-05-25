// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema({
//   name: String,
//   price: Number,
//   quantity: Number
// }, { timestamps: true });

// export default mongoose.model("Product", productSchema);



import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  quantity: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model("Product", productSchema);