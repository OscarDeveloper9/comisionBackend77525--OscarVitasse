import { createServer } from "http";
import { Server } from "socket.io";
import app from "./app.js";
import ProductManager from "./managers/ProductManager.js";

const PORT = 8080;

// Servidor HTTP
const httpServer = createServer(app);

// Socket.io
const io = new Server(httpServer);

// Instancia de ProductManager
const productManager = new ProductManager("./src/data/products.json");

// WebSockets
io.on("connection", (socket) => {
  console.log("🟢 Cliente conectado vía WebSocket");

  // Crear producto desde WS
  socket.on("newProduct", async (product) => {
    await productManager.addProduct(product);
    io.emit("updateProducts", await productManager.getProducts());
  });

  // Eliminar producto desde WS
  socket.on("deleteProduct", async (id) => {
    try {
      await productManager.deleteProduct(parseInt(id));
      io.emit("updateProducts", await productManager.getProducts());
    } catch (error) {
      console.error("❌ Error al eliminar producto:", error.message);
    }
  });

  socket.on("disconnect", () => {
    console.log("🔴 Cliente desconectado");
  });
});

// Levantar servidor
httpServer.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});
