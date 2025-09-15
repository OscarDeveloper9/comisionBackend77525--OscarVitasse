import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./src/models/products.js";

dotenv.config();

const products = [
  {
    title: "Camisa Azul",
    description: "Algodón hombre",
    price: 2500,
    category: "ropa",
    status: true,
    imageUrl: "https://picsum.photos/seed/camisa1/400/300",
  },
  {
    title: "Pantalón Negro",
    description: "Slim fit",
    price: 3500,
    category: "ropa",
    status: true,
    imageUrl: "https://picsum.photos/seed/pantalon1/400/300",
  },
  {
    title: "Zapatillas Running",
    description: "Deportivas",
    price: 5000,
    category: "calzado",
    status: true,
    imageUrl: "https://picsum.photos/seed/zapatillas1/400/300",
  },
  {
    title: "Mochila Escolar",
    description: "Grande",
    price: 4200,
    category: "accesorios",
    status: true,
    imageUrl: "https://picsum.photos/seed/mochila1/400/300",
  },
  {
    title: "Gorra Negra",
    description: "Unisex",
    price: 1200,
    category: "accesorios",
    status: true,
    imageUrl: "https://picsum.photos/seed/gorra1/400/300",
  },
  {
    title: "Bufanda Roja",
    description: "Invierno",
    price: 1800,
    category: "accesorios",
    status: true,
    imageUrl: "https://picsum.photos/seed/bufanda1/400/300",
  },
  {
    title: "Camisa Verde",
    description: "Algodón hombre",
    price: 2600,
    category: "ropa",
    status: true,
    imageUrl: "https://picsum.photos/seed/camisa2/400/300",
  },
  {
    title: "Zapatos de Cuero",
    description: "Formales",
    price: 5500,
    category: "calzado",
    status: true,
    imageUrl: "https://picsum.photos/seed/zapatos1/400/300",
  },
  {
    title: "Chaqueta Azul",
    description: "Invierno",
    price: 4800,
    category: "ropa",
    status: true,
    imageUrl: "https://picsum.photos/seed/chaqueta1/400/300",
  },
  {
    title: "Sombrero Negro",
    description: "Elegante",
    price: 1500,
    category: "accesorios",
    status: true,
    imageUrl: "https://picsum.photos/seed/sombrero1/400/300",
  },
  {
    title: "Camisa Roja",
    description: "Algodón hombre",
    price: 2550,
    category: "ropa",
    status: true,
    imageUrl: "https://picsum.photos/seed/camisa3/400/300",
  },
  {
    title: "Pantalón Gris",
    description: "Slim fit",
    price: 3600,
    category: "ropa",
    status: true,
    imageUrl: "https://picsum.photos/seed/pantalon2/400/300",
  },
  {
    title: "Zapatillas Urban",
    description: "Casual",
    price: 5200,
    category: "calzado",
    status: true,
    imageUrl: "https://picsum.photos/seed/zapatillas2/400/300",
  },
  {
    title: "Mochila Pequeña",
    description: "Compacta",
    price: 4000,
    category: "accesorios",
    status: true,
    imageUrl: "https://picsum.photos/seed/mochila2/400/300",
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ Conectado a MongoDB Atlas");

    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("🌱 Productos insertados correctamente");

    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Error en seed:", err);
  }
}

seed();
