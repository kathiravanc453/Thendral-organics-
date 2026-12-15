let allProducts = [];
let selectedCategory = "All";
let searchQuery = "";

const productGrid = document.getElementById("product-grid");
const statusEl = document.getElementById("status");
const resultCountEl = document.getElementById("result-count");
const searchInput = document.getElementById("search-input");
const filterButtonsContainer = document.getElementById("filter-buttons");

function formatINR(amount) {
  return amount.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR"
  });
}

function getProductImageUrl(product) {
  if (product.image) {
    return product.image;
  }

  const label = encodeURIComponent(product.name);
  return `https://placehold.co/300x200/png?text=${label}`;
}

async function loadProducts() {
  statusEl.textContent = "Loading products...";

  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    allProducts = await response.json();
    statusEl.textContent = "";
    applyFilters();
  } catch (error) {
    statusEl.textContent = "Sorry, products could not be loaded. Please refresh.";
    resultCountEl.textContent = "Showing 0 of 0 products";
    console.error("Failed to fetch products:", error);
  }
}

function applyFilters() {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = allProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  resultCountEl.textContent = `Showing ${filtered.length} of ${allProducts.length} products`;
  renderProducts(filtered);
}

function renderProducts(products) {
  productGrid.innerHTML = "";

  if (products.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "empty-state";
    emptyMsg.textContent = "No products match your search.";
    productGrid.appendChild(emptyMsg);
    return;
  }

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = getProductImageUrl(product);
    img.alt = product.name;

    const body = document.createElement("div");
    body.className = "card-body";

    const category = document.createElement("span");
    category.className = "card-category";
    category.textContent = product.category;

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "card-price";
    price.textContent = formatINR(product.price);

    body.append(category, title, price);

    if (!product.inStock) {
      const stockLabel = document.createElement("span");
      stockLabel.className = "stock-badge";
      stockLabel.textContent = "Out of stock";
      body.appendChild(stockLabel);
    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn-add";
    button.textContent = "Add to cart";

    if (!product.inStock) {
      button.disabled = true;
    } else {
      button.addEventListener("click", () => {
        if (typeof addToCart === "function") {
          addToCart(product);
        }
      });
    }

    body.appendChild(button);
    card.append(img, body);
    productGrid.appendChild(card);
  });
}

// Category filter buttons with aria-pressed state (Task 3)
filterButtonsContainer.addEventListener("click", (event) => {
  const clickedBtn = event.target.closest("button[data-category]");
  if (!clickedBtn) return;

  selectedCategory = clickedBtn.dataset.category;

  const allButtons = filterButtonsContainer.querySelectorAll("button[data-category]");
  allButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", btn === clickedBtn ? "true" : "false");
  });

  applyFilters();
});

// Live case-insensitive search
searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value;
  applyFilters();
});

loadProducts();