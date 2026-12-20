// Get all filter buttons
const filterButtons = document.querySelectorAll(".filter");

// Get all products
const products = document.querySelectorAll(".product");

// Filter products
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    // Add active class
    button.classList.add("active");

    // Get selected category
    const category = button.dataset.category;

    // Show selected products
    products.forEach((product) => {
      const productCategory = product.dataset.category;

      if (category === "all" || category === productCategory) {
        product.classList.remove("hidden");
      } else {
        product.classList.add("hidden");
      }
    });
  });
});
