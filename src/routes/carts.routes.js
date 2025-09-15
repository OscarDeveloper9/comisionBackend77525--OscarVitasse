import { Router } from "express";
import Cart from "../models/carts.js";

const router = Router();

// POST -> Agregar producto al carrito
router.post("/:cid/products/:pid", async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findById(cid);
    if (!cart) return res.status(404).send("Carrito no encontrado");

    const existingProduct = cart.products.find(
      (p) => p.product.toString() === pid
    );

    if (existingProduct) {
      existingProduct.quantity += parseInt(quantity) || 1;
    } else {
      cart.products.push({ product: pid, quantity: parseInt(quantity) || 1 });
    }

    await cart.save();

    req.session.message = "Producto agregado al carrito";
    res.redirect("/products");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al agregar producto al carrito");
  }
});

// DELETE -> Eliminar un producto específico del carrito
router.delete("/:cid/products/:pid", async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const cart = await Cart.findById(cid);
    if (!cart) return res.status(404).send("Carrito no encontrado");

    cart.products = cart.products.filter((p) => p.product.toString() !== pid);

    await cart.save();
    res.status(200).json({ status: "success", message: "Producto eliminado" });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ status: "error", message: "Error al eliminar producto" });
  }
});

// PUT -> Actualizar cantidad de un producto
router.put("/:cid/products/:pid", async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findById(cid);
    if (!cart) return res.status(404).send("Carrito no encontrado");

    const productInCart = cart.products.find(
      (p) => p.product.toString() === pid
    );

    if (productInCart) {
      productInCart.quantity = parseInt(quantity) || 1;
      await cart.save();
      res
        .status(200)
        .json({ status: "success", message: "Cantidad actualizada" });
    } else {
      res.status(404).json({
        status: "error",
        message: "Producto no encontrado en carrito",
      });
    }
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ status: "error", message: "Error al actualizar cantidad" });
  }
});

// PUT -> Reemplazar todo el carrito con un arreglo de productos
router.put("/:cid", async (req, res) => {
  try {
    const { cid } = req.params;
    const { products } = req.body; // [{ product: id, quantity: n }, ...]

    const cart = await Cart.findById(cid);
    if (!cart) return res.status(404).send("Carrito no encontrado");

    cart.products = products;
    await cart.save();

    res.status(200).json({ status: "success", message: "Carrito actualizado" });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ status: "error", message: "Error al actualizar carrito" });
  }
});

// DELETE -> Vaciar todo el carrito
router.delete("/:cid", async (req, res) => {
  try {
    const { cid } = req.params;

    const cart = await Cart.findById(cid);
    if (!cart) return res.status(404).send("Carrito no encontrado");

    cart.products = [];
    await cart.save();

    res.status(200).json({ status: "success", message: "Carrito vaciado" });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ status: "error", message: "Error al vaciar carrito" });
  }
});

export default router;
