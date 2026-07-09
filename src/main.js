const product = document.querySelector("#product");

const next_button = product.querySelector("#next-image-button");
const previous_button = product.querySelector("#previous-image-button");
const product_image = product.querySelector("#product-image");

next_button.addEventListener("click", () => {
  const url = getNextImageUrl();
  product_image.src = url;
});

previous_button.addEventListener("click", () => {
  const url = getPreviousImageUrl();
  product_image.src = url;
});

const IMAGE_URLS = [
  "./images/image-product-1.jpg",
  "./images/image-product-2.jpg",
  "./images/image-product-3.jpg",
  "./images/image-product-4.jpg",
];

let CURRENT_IDX = 0;

function getNextImageUrl() {
  CURRENT_IDX += 1;
  CURRENT_IDX %= IMAGE_URLS.length;

  return IMAGE_URLS[CURRENT_IDX];
}

function getPreviousImageUrl() {
  CURRENT_IDX -= 1;
  if (CURRENT_IDX < 0) CURRENT_IDX = IMAGE_URLS.length - 1;

  return IMAGE_URLS[CURRENT_IDX];
}

const sidebar_open_button = document.querySelector("#sidebar-open-button");
const sidebar_close_button = document.querySelector("#sidebar-close-button");
const sidebar = document.querySelector("#sidebar");

sidebar_open_button.addEventListener("click", () => {
  openSidebar();
});

sidebar_close_button.addEventListener("click", () => {
  closeSidebar();
});

function openSidebar() {
  sidebar.classList.add("sidebar--active");
  sidebar.querySelector(".primary-nav__link a");
  first_elem?.focus();
}

function closeSidebar() {
  sidebar.classList.remove("sidebar--active");
  sidebar_open_button.focus();
}

const CART = [];

function addToCart(product_id, product_name, quantity) {
  const prod = findProduct(product_id);
  if (prod == null) {
    CART.push({ product_id, product_name, quantity });
  } else prod.quantity += quantity;

  informAllCartListeners();
}

function removeFromCart(product_id, quantity) {
  const prod = findProduct(product_id);
  if (prod == null) return;

  if (quantity >= prod.quantity) {
    const idx = CART.indexOf(prod);
    if (idx !== -1) CART.splice(idx, 1);
  } else {
    prod.quantity -= quantity;
  }

  informAllCartListeners();
}

function findProduct(product_id) {
  return CART.find((elem) => elem.product_id === product_id);
}

const product_increase_btn = product.querySelector(".product__inc-button");
const product_decrease_btn = product.querySelector(".product__dec-button");
const add_to_cart_btn = product.querySelector(".product__add-to-cart-button");

const product_counter_text = product.querySelector(".product__counter-text");
const cart_item_count = document.querySelector("#cart-item-count");

const product_name = product.querySelector(".product__name");

product_increase_btn.addEventListener("click", () => {
  addToCart(1, product_name.textContent, 1);
});

product_decrease_btn.addEventListener("click", () => {
  removeFromCart(1, 1);
});

add_to_cart_btn.addEventListener("click", () => {
  addToCart(1, product_name.textContent, 1);
});

function informAllCartListeners() {
  const prod = CART[0] ?? { quantity: 0 };
  product_counter_text.textContent = String(prod.quantity);
  cart_item_count.textContent = String(prod.quantity);

  if (prod.quantity === 0)
    cart_item_count.classList.remove("cart-icon__count--active");
  else cart_item_count.classList.add("cart-icon__count--active");
}
