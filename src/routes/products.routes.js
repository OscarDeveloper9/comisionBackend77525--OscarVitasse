// src/routes/products.routes.js
import { Router } from "express";
import Product from "../models/products.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    let { limit = 9, page = 1, sort, query } = req.query;

    limit = parseInt(limit);
    page = parseInt(page);

    const filter = {};
    if (query) {
      // Buscar por categoría o por disponibilidad (status)
      if (query === "available") filter.status = true;
      else if (query === "unavailable") filter.status = false;
      else filter.category = query;
    }

    const sortOption = {};
    if (sort) {
      if (sort === "asc") sortOption.price = 1;
      if (sort === "desc") sortOption.price = -1;
    }

    const options = { page, limit, sort: sortOption, lean: true };

    const result = await Product.paginate(filter, options); // <-- paginación mongoose-paginate

    res.json({
      status: "success",
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage
        ? `/api/products?limit=${limit}&page=${result.prevPage}`
        : null,
      nextLink: result.hasNextPage
        ? `/api/products?limit=${limit}&page=${result.nextPage}`
        : null,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "error", error: error.message });
  }
});

export default router;
