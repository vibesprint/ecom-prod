const product = document.querySelector("#product");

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

const galleries = document.querySelectorAll(".gallery");

function makeThumbnailImageButton(gallery, src, aria_label, isActive) {
  const classes = ["thumbnails__thumbnail"];
  if (isActive) classes.push("thumbnails__thumbnail--active");

  const button = document.createElement("button");
  button.setAttribute("aria-label", aria_label);
  for (let cls of classes) button.classList.add(cls);

  button.addEventListener("click", () => setActiveThumbnail(gallery, button));

  const img = document.createElement("img");
  img.src = src;
  img.alt = "";
  img.classList.add("thumbnails__thumbnail-image");

  button.appendChild(img);

  return button;
}

function setActiveThumbnail(gallery, thumbnail) {
  const thumbnails_container = gallery.querySelector(".thumbnails");
  const product_image = gallery.querySelector(".gallery__product-image");

  for (let child of thumbnails_container.querySelectorAll(
    ".thumbnails__thumbnail",
  )) {
    child.classList.remove("thumbnails__thumbnail--active");
  }

  thumbnail.classList.add("thumbnails__thumbnail--active");

  let imgidx = thumbnail.getAttribute("url_idx");
  imgidx = parseInt(imgidx);
  if (Number.isNaN(imgidx) || imgidx < 0 || imgidx >= IMAGE_URLS.length) {
    console.error("unable to set the active image");
    return;
  }

  product_image.src = IMAGE_URLS[imgidx];
}

function initGalleries() {
  for (let gallery of galleries) {
    initThumbnails(gallery);
    initGalleryNavigation(gallery);
  }
}

function initThumbnails(gallery) {
  const thumbnails_container = gallery.querySelector(".thumbnails");

  const imgs = [];
  let idx = 0;
  for (let url of IMAGE_URLS) {
    let isActive;
    if (idx === 0) isActive = true;
    else isActive = false;

    const label = "Activate thumbnail " + (idx + 1);
    const button = makeThumbnailImageButton(gallery, url, label, isActive);
    button.setAttribute("url_idx", idx);
    imgs.push(button);

    idx += 1;
  }

  for (let img of imgs) thumbnails_container.appendChild(img);
}

function initGalleryNavigation(gallery) {
  const next_button = gallery.querySelector(".gallery-nav__next-button");
  const prev_button = gallery.querySelector(".gallery-nav__prev-button");

  const product_image = gallery.querySelector(".gallery__product-image");

  next_button.addEventListener("click", () => {
    product_image.src = getNextImageUrl();
  });

  prev_button.addEventListener("click", () => {
    product_image.src = getPreviousImageUrl();
  });
}

initGalleries();

function initLightbox() {
  const lightbox = document.querySelector("#lightbox");
  const close_button = lightbox.querySelector(".lightbox__close-button");

  close_button.addEventListener("click", () => {
    lightbox.close();
  });

  initNavThumbnailsSync(lightbox.querySelector(".gallery"));

  // Wire the show lightbox action

  const product_image = product.querySelector(".product__image-button");
  product_image.addEventListener("click", () => {
    lightbox.showModal();
  });

  // Disable lightbox showing for smaller devices

  const mq = window.matchMedia("(max-width: 80rem)");
  const updateButton = () => {
    product_image.disabled = mq.matches;
  };

  updateButton();
  mq.addEventListener("change", updateButton);
}

function initNavThumbnailsSync() {
  // TODO
  // When the lightox next and previous button is pressed, both the main product image
  // and active thumnnail image should sync
}

initLightbox();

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
  const first_elem = sidebar.querySelector(".primary-nav__link a");
  first_elem?.focus();
}

function closeSidebar() {
  sidebar.classList.remove("sidebar--active");
  sidebar_open_button.focus();
}

const CART = [];

function addToCart(product_id, product_name, quantity, price) {
  const prod = findProduct(product_id);
  if (prod == null) {
    CART.push({ product_id, product_name, quantity, price });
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
const add_to_cart_btn = product.querySelector(".add-to-cart-button");

const product_counter_text = product.querySelector(".product__counter-text");
const cart_item_count = document.querySelector("#cart-item-count");

const product_name = product.querySelector(".product__name");

product_increase_btn.addEventListener("click", () => {
  let product_price = parseInt(product.getAttribute("product_price"));
  product_price = Number.isNaN(product_price) ? 100 : product_price;
  addToCart(1, product_name.textContent, 1, product_price);
});

product_decrease_btn.addEventListener("click", () => {
  removeFromCart(1, 1);
});

add_to_cart_btn.addEventListener("click", () => {
  let product_price = parseInt(product.getAttribute("product_price"));
  product_price = Number.isNaN(product_price) ? 100 : product_price;
  addToCart(1, product_name.textContent, 1, product_price);
});

function informAllCartListeners() {
  const prod = CART[0] ?? { quantity: 0 };
  product_counter_text.textContent = String(prod.quantity);
  cart_item_count.textContent = String(prod.quantity);

  updateCartDisplay();

  if (prod.quantity === 0)
    cart_item_count.classList.remove("cart-icon__count--active");
  else cart_item_count.classList.add("cart-icon__count--active");
}

/*
 * Required HTML structure of an item in cart display

              <li class="cart-items-list__item">
                <div class="cart-items-list__item-details">
                  <img
                    class="cart-items-list__item-image"
                    src="./images/image-product-1-thumbnail.jpg"
                    alt="Product"
                  />
                  <div class="cart-items-list__item-copy">
                    <p class="cart-items-list__item-title">
                      Fall Limited Edition Sneakers
                    </p>
                    <div class="cart-items-list__item-pricing">
                      <p class="cart-items-list__price-and-quantity">
                        $125.00 x 3
                      </p>
                      <p class="cart-items-list__item-total-price">$375.00</p>
                    </div>
                  </div>
                </div>

                <button
                  class="cart-items-list__delete-button"
                  aria-label="delete item"
                >
                  <img src="./images/icon-delete.svg" alt="" />
                </button>
              </li>
*/

const cart_button = document.querySelector("#cart-button");
const cart_display = document.querySelector("#cart-display");
const items_list_element = cart_display.querySelector("#items-in-cart");
const cart_list = cart_display.querySelector("#cart-list");

cart_button.addEventListener("click", () => {
  cart_display.classList.toggle("cart-display--disabled");
});

function updateCartDisplay() {
  items_list_element.replaceChildren();
  for (let prod of CART)
    items_list_element.appendChild(makeLiFromProduct(prod));

  if (CART.length > 0) cart_list.classList.remove("cart-items-list--empty");
  else cart_list.classList.add("cart-items-list--empty");
}

function makeLiFromProduct(product) {
  const li = document.createElement("li");
  li.classList.add("cart-items-list__item");

  const details = makeItemDetailsFromProduct(product);

  const button = document.createElement("button");
  button.classList.add("cart-items-list__delete-button");
  button.setAttribute("aria-label", "delete this item");
  button.addEventListener("click", () => {
    removeFromCart(product.product_id, product.quantity);
  });

  const btn_image = document.createElement("img");
  btn_image.src = "./images/icon-delete.svg";
  btn_image.alt = "";

  button.appendChild(btn_image);

  li.appendChild(details);
  li.appendChild(button);
  return li;
}

function makeItemDetailsFromProduct(product) {
  const div = document.createElement("div");
  div.classList.add("cart-items-list__item-details");

  const img = document.createElement("img");
  img.src = "./images/image-product-1-thumbnail.jpg";
  img.alt = "Product";
  img.classList.add("cart-items-list__item-image");

  const item_copy = makeItemCopyFromProduct(product);

  div.appendChild(img);
  div.appendChild(item_copy);

  return div;
}

function makeItemCopyFromProduct(product) {
  const div = document.createElement("div");
  div.classList.add("cart-items-list__item-copy");

  const p = document.createElement("p");
  p.classList.add("cart-items-list__item-title");
  p.textContent = product.product_name;

  const item_pricing = document.createElement("div");
  item_pricing.classList.add("cart-items-list__item-pricing");
  const price_and_quantity = document.createElement("p");
  price_and_quantity.classList.add("cart-items-list__price-and-quantity");
  price_and_quantity.textContent = `\$${product.price} x ${product.quantity}`;

  item_pricing.appendChild(price_and_quantity);

  const total_price = document.createElement("p");
  total_price.classList.add("cart-items-list__item-total-price");
  total_price.textContent = `\$${product.price * product.quantity}`;

  item_pricing.appendChild(total_price);

  div.appendChild(p);
  div.appendChild(item_pricing);

  return div;
}
