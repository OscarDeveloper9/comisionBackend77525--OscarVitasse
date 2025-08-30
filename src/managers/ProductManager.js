import { promises as fs } from "fs";

export default class ProductManager {
  constructor(path) {
    this.path = path;
  }

  // Obtener todos los productos
  async getProducts() {
    try {
      const data = await fs.readFile(this.path, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      if (error.code === "ENOENT") {
        await fs.writeFile(this.path, JSON.stringify([], null, 2));
        return [];
      }
      throw error;
    }
  }

  // Obtener producto por ID
  async getProductById(id) {
    const products = await this.getProducts();
    return products.find((p) => p.id === id) || null;
  }

  // Agregar producto con ID autoincremental seguro
  async addProduct(product) {
    const products = await this.getProducts();

    // Calcular el máximo ID existente
    const maxId = products.reduce((max, p) => (p.id > max ? p.id : max), 0);
    const newId = maxId + 1;

    const newProduct = {
      id: newId,
      title: product.title,
      description: product.description || "",
      price: product.price,
      thumbnail: product.thumbnail || "",
      code: product.code || `CODE-${newId}`,
      stock: product.stock || 0,
    };

    products.push(newProduct);
    await fs.writeFile(this.path, JSON.stringify(products, null, 2));
    return newProduct;
  }

  // Eliminar producto
  async deleteProduct(id) {
    let products = await this.getProducts();
    const productIndex = products.findIndex((p) => p.id === id);

    if (productIndex === -1) {
      throw new Error("Producto no encontrado");
    }

    products.splice(productIndex, 1);
    await fs.writeFile(this.path, JSON.stringify(products, null, 2));
    return true;
  }
}
