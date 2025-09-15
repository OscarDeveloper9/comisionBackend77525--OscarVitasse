import express from "express";
import mongoose from "mongoose";
import session from "express-session";
import methodOverride from "method-override";
import dotenv from "dotenv";

import viewsRouter from "./routes/views.routes.js";
import cartsRouter from "./routes/carts.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  })
);

// Handlebars
import { engine } from "express-handlebars";
app.engine("handlebars", engine({ helpers: { multiply: (a, b) => a * b } }));
app.set("view engine", "handlebars");
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.set("views", path.join(__dirname, "views"));

// Rutas
app.use("/", viewsRouter);
app.use("/api/carts", cartsRouter);

// Conexión a MongoDB
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("✅ Conectado a MongoDB Atlas");
    app.listen(PORT, () =>
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.error("❌ Error al conectar MongoDB:", err));
