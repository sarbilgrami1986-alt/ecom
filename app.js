const products = [
  {
    id: "desk-lamp",
    name: "Arc Desk Lamp",
    category: "Office",
    price: 58,
    rating: 4.8,
    badge: "Best seller",
    description: "Dimmable aluminum lamp with warm and cool lighting modes.",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "headphones",
    name: "Pulse Headphones",
    category: "Tech",
    price: 129,
    rating: 4.7,
    badge: "New",
    description: "Wireless over-ear audio with active noise reduction.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "weekender",
    name: "Canvas Weekender",
    category: "Travel",
    price: 86,
    rating: 4.9,
    badge: "Travel pick",
    description: "Durable carry-on bag with laptop sleeve and shoe pocket.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "chair",
    name: "Contour Chair",
    category: "Home",
    price: 214,
    rating: 4.6,
    badge: "Limited",
    description: "Compact lounge chair with a supportive curved profile.",
    image:
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "charger",
    name: "Stack Charger",
    category: "Tech",
    price: 44,
    rating: 4.5,
    badge: "Fast ship",
    description: "Three-device wireless charger for phone, watch, and buds.",
    image:
      "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "organizer",
    name: "Modular Organizer",
    category: "Office",
    price: 32,
    rating: 4.4,
    badge: "Desk",
    description: "Stackable trays and cups for daily desk essentials.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mug",
    name: "Thermal Travel Mug",
    category: "Travel",
    price: 29,
    rating: 4.8,
    badge: "Hot deal",
    description: "Leak-resistant insulated mug that fits standard cupholders.",
    image:
      "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "throw",
    name: "Woven Cotton Throw",
    category: "Home",
    price: 68,
    rating: 4.7,
    badge: "Cozy",
    description: "Textured cotton throw for sofas, beds, and reading corners.",
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80",
  },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const state = {
  activeCategory: "All",
  search: "",
  cart: JSON.parse(localStorage.getItem("urban-cart") || "{}"),
};

const productGrid = document.querySelector("[data-products]");
const categoryList = document.querySelector("[data-categories]");
const searchInput = document.querySelector("[data-search]");
const emptyState = document.querySelector("[data-empty]");
const cartDrawer = document.querySelector("[data-cart-drawer]");
const cartItems = document.querySelector("[data-cart-items]");
const cartEmpty = document.querySelector("[data-cart-empty]");
const cartCount = document.querySelector("[data-cart-count]");
const subtotalEl = document.querySelector("[data-subtotal]");
const shippingEl = document.querySelector("[data-shipping]");
const totalEl = document.querySelector("[data-total]");

function getCartItems() {
  return Object.entries(state.cart)
    .map(([id, quantity]) => ({
      ...products.find((product) => product.id === id),
      quantity,
    }))
    .filter((item) => item.id);
}

function saveCart() {
  localStorage.setItem("urban-cart", JSON.stringify(state.cart));
}

function renderCategories() {
  const categories = ["All", ...new Set(products.map((product) => product.category))];
  categoryList.innerHTML = categories
    .map(
      (category) => `
        <button
          class="category-tab ${category === state.activeCategory ? "active" : ""}"
          type="button"
          data-category="${category}"
        >
          ${category}
        </button>
      `,
    )
    .join("");
}

function renderProducts() {
  const query = state.search.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const matchesCategory =
      state.activeCategory === "All" || product.category === state.activeCategory;
    const matchesSearch = [product.name, product.category, product.description]
      .join(" ")
      .toLowerCase()
      .includes(query);

    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = filtered
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            <span class="badge">${product.badge}</span>
          </div>
          <div class="product-info">
            <div class="product-meta">
              <h3>${product.name}</h3>
              <span class="price">${money.format(product.price)}</span>
            </div>
            <p>${product.description}</p>
            <span class="rating">${product.rating.toFixed(1)} rating</span>
            <button class="add-button" type="button" data-add="${product.id}">
              Add to cart
            </button>
          </div>
        </article>
      `,
    )
    .join("");

  emptyState.hidden = filtered.length > 0;
}

function renderCart() {
  const items = getCartItems();
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 7.95;

  cartItems.innerHTML = items
    .map(
      (item) => `
        <article class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div>
            <div class="cart-line">
              <h3>${item.name}</h3>
              <strong>${money.format(item.price * item.quantity)}</strong>
            </div>
            <span class="price">${money.format(item.price)}</span>
            <div class="qty-control" aria-label="Quantity controls for ${item.name}">
              <button type="button" data-decrease="${item.id}" aria-label="Decrease quantity">-</button>
              <span>${item.quantity}</span>
              <button type="button" data-increase="${item.id}" aria-label="Increase quantity">+</button>
            </div>
          </div>
        </article>
      `,
    )
    .join("");

  cartEmpty.hidden = items.length > 0;
  cartItems.hidden = items.length === 0;
  cartCount.textContent = items.reduce((sum, item) => sum + item.quantity, 0);
  subtotalEl.textContent = money.format(subtotal);
  shippingEl.textContent = shipping === 0 ? "Free" : money.format(shipping);
  totalEl.textContent = money.format(subtotal + shipping);
  saveCart();
}

function setCategory(category) {
  state.activeCategory = category;
  renderCategories();
  renderProducts();
}

function addToCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  renderCart();
  openCart();
}

function updateQuantity(id, delta) {
  state.cart[id] = (state.cart[id] || 0) + delta;

  if (state.cart[id] <= 0) {
    delete state.cart[id];
  }

  renderCart();
}

function openCart() {
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("cart-visible");
}

function closeCart() {
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("cart-visible");
}

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const categoryButton = event.target.closest("[data-category]");
  const categoryJump = event.target.closest("[data-category-jump]");
  const increaseButton = event.target.closest("[data-increase]");
  const decreaseButton = event.target.closest("[data-decrease]");

  if (addButton) addToCart(addButton.dataset.add);
  if (categoryButton) setCategory(categoryButton.dataset.category);
  if (categoryJump) {
    setCategory(categoryJump.dataset.categoryJump);
    document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
  }
  if (increaseButton) updateQuantity(increaseButton.dataset.increase, 1);
  if (decreaseButton) updateQuantity(decreaseButton.dataset.decrease, -1);
  if (event.target.closest("[data-cart-open]")) openCart();
  if (event.target.closest("[data-cart-close]")) closeCart();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCart();
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
});

renderCategories();
renderProducts();
renderCart();
