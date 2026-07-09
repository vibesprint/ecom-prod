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
