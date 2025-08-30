import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const productManager = new ProductManager("./src/data/products.json");

export default (io) => {
  const router = Router();

  // Crear producto vía HTTP
  router.post("/", async (req, res) => {
    try {
      const newProduct = await productManager.addProduct(req.body);
      // Emitimos a los sockets que hay un producto nuevo
      io.emit("updateProducts", await productManager.getProducts());
      res.status(201).json(newProduct);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // Eliminar producto vía HTTP
  router.delete("/:pid", async (req, res) => {
    try {
      const pid = parseInt(req.params.pid);
      await productManager.deleteProduct(pid);
      io.emit("updateProducts", await productManager.getProducts());
      res.json({ message: "Producto eliminado correctamente" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  return router;
};
