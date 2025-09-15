import { Router } from "express";
import Product from "../models/products.js";
import Cart from "../models/carts.js";

const router = Router();

// RUTA RAÍZ: redirige a /products
router.get("/", (req, res) => {
  res.redirect("/products");
});

// Vista de productos con paginación y carrito
router.get("/products", async (req, res) => {
  try {
    // Crear carrito en sesión si no existe
    if (!req.session.cartId) {
      const newCart = await Cart.create({ products: [] });
      req.session.cartId = newCart._id;
    }
    const cartId = req.session.cartId.toString();

    let { limit = 9, page = 1, sort, query } = req.query;
    limit = parseInt(limit);
    page = parseInt(page);

    const filter = {};
    if (query) {
      if (query === "available") filter.status = true;
      else if (query === "unavailable") filter.status = false;
      else filter.category = query;
    }

    const sortOption = {};
    if (sort) {
      if (sort === "asc") sortOption.price = 1;
      else if (sort === "desc") sortOption.price = -1;
    }

    const options = { page, limit, sort: sortOption, lean: true };
    const result = await Product.paginate(filter, options);

    const cart = await Cart.findById(cartId);
    const totalItems = cart
      ? cart.products.reduce((acc, p) => acc + p.quantity, 0)
      : 0;

    res.render("home", {
      products: result.docs || [],
      totalPages: result.totalPages || 1,
      page: result.page || 1,
      hasPrevPage: result.hasPrevPage || false,
      hasNextPage: result.hasNextPage || false,
      prevPage: result.prevPage || null,
      nextPage: result.nextPage || null,
      cartId,
      totalItems,
    });
  } catch (error) {
    console.error("ERROR EN /products:", error);
    res.status(500).send("Error al cargar productos");
  }
});

// Vista de detalle de producto
router.get("/products/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    const product = await Product.findById(pid).lean();

    if (!product) return res.status(404).send("Producto no encontrado");

    const cartId = req.session.cartId || null;
    let totalItems = 0;

    if (cartId) {
      const cart = await Cart.findById(cartId);
      totalItems = cart
        ? cart.products.reduce((acc, p) => acc + p.quantity, 0)
        : 0;
    }

    res.render("productDetail", {
      product,
      cartId,
      totalItems,
    });
  } catch (err) {
    console.error("ERROR EN /products/:pid", err);
    res.status(500).send("Error al cargar el detalle del producto");
  }
});

// Vista de carrito específico
router.get("/carts/:cid", async (req, res) => {
  try {
    const { cid } = req.params;
    const cart = await Cart.findById(cid).populate("products.product").lean();

    if (!cart) return res.status(404).send("Carrito no encontrado");

    const totalItems = cart.products.reduce((acc, p) => acc + p.quantity, 0);

    res.render("cart", {
      cart,
      cartId: cart._id,
      totalItems,
    });
  } catch (error) {
    console.error("ERROR EN /carts/:cid:", error);
    res.status(500).send("Error al cargar carrito");
  }
});

export default router;
