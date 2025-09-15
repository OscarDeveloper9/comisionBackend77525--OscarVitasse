document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".add-to-cart");
  const cartId = "68c3fe5c83765298ea2e1930"; // 👉 cambia al ID real de tu carrito

  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const productId = btn.getAttribute("data-product-id");

      try {
        const response = await fetch(
          `/api/carts/${cartId}/products/${productId}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ quantity: 1 }),
          }
        );

        if (!response.ok) throw new Error("Error al agregar producto");

        Swal.fire({
          title: "¡Producto agregado!",
          text: "Se añadió al carrito correctamente 🎉",
          icon: "success",
          confirmButtonText: "Ver carrito",
          showCancelButton: true,
          cancelButtonText: "Seguir comprando",
        }).then((result) => {
          if (result.isConfirmed) {
            window.location.href = `/carts/${cartId}`;
          }
        });
      } catch (err) {
        Swal.fire({
          title: "Error",
          text: err.message,
          icon: "error",
        });
      }
    });
  });
});
