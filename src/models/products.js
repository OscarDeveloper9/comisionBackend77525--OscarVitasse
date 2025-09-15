import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    thumbnail: { type: String, default: "" },
    category: { type: String, required: true },
    stock: { type: Number, default: 0 },
    status: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Agregar plugin de paginación
productSchema.plugin(mongoosePaginate);

// Registrar modelo
const Product = mongoose.model("Product", productSchema);
export default Product;
