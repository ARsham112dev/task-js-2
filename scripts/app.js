// Products Data
import { products } from "./modules/products.js";
// Shopping Cart Variables
const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
let filteredProducts = [];
let addToCartBtn;
let cartCount = Number(shoppingCart.length);
let allAddButtons;
let allIncreaseBtns;
let allDecreaseBtns;
let allRedirectLinks;
let ifAllChip = true;

// DOM Elements
const productsLength = document.getElementById("products-lenght");
const searchBar = document.getElementById("search-bar");
const allChip = document.getElementById("all-chip");
const audioChip = document.getElementById("audio-chip");
const footwearChip = document.getElementById("footwaer-chip");
const accessoriesChip = document.getElementById("accessories-chip");
const lifestyleChip = document.getElementById("lifestyle-chip");
const productsSec = document.getElementById("products");
const myCartCartCount = document.getElementById("my-cart-number");

if (allChip) {
  allChip.classList.replace("chip", "active-chip");
  filteredProducts = products;
  productsLength.textContent = products.length;
  filteredProducts.map((product) => {
    const creatImg = document.createElement("img");
    const creatProductSection = document.createElement("section");
    const creatProductDetailesLink = document.createElement("a");
    const creatProductCardName = document.createElement("h3");
    const creattopTitle = document.createElement("p");
    const creatSubTitle = document.createElement("p");
    const creatPrice = document.createElement("p");
    const creatProductFooter = document.createElement("div");
    const creatAddToBtn = document.createElement("button");
    const creatQuantityBox = document.createElement("div");
    const creatQuantityIncrease = document.createElement("button");
    const creatQuantityBoxValue = document.createElement("p");
    const creatQuantityDecrease = document.createElement("button");
    const productSection = productsSec.appendChild(creatProductSection);
    productSection.className = "product";
    productSection.id = product.id;
    const productDetailesLink = productSection.appendChild(
      creatProductDetailesLink,
    );
    productDetailesLink.className = "product-detailes-link";
    productDetailesLink.href = "./pages/product-details.html";
    const img = productDetailesLink.appendChild(creatImg);
    img.src = product.image;
    img.className = "product-img";
    const topTitle = productDetailesLink.appendChild(creattopTitle);
    topTitle.textContent = product.topTitle;
    topTitle.className = "product-topTitle";
    const productCardName =
      productDetailesLink.appendChild(creatProductCardName);
    productCardName.textContent = product.pName;
    const subTitle = productDetailesLink.appendChild(creatSubTitle);
    subTitle.textContent = product.subTitle;
    subTitle.className = "product-subTitle";
    const productFooter = productSection.appendChild(creatProductFooter);
    productFooter.className = "product-footer";
    const price = productFooter.appendChild(creatPrice);
    price.textContent = `$${product.price}`;
    price.className = "product-price";
    addToCartBtn = productFooter.appendChild(creatAddToBtn);
    addToCartBtn.textContent = "+ Add to cart";
    addToCartBtn.className = "add-to-cart-btn";
    addToCartBtn.id = product.id;
    const quantityBox = productFooter.appendChild(creatQuantityBox);
    quantityBox.className = "quantity-box";
    quantityBox.classList.add("dis-none");
    quantityBox.id = product.id;
    const quantityIncrease = quantityBox.appendChild(creatQuantityIncrease);
    quantityIncrease.className = "quantity-increase";
    quantityIncrease.id = product.id;
    quantityIncrease.textContent = "+";
    const quantityBoxValue = quantityBox.appendChild(creatQuantityBoxValue);
    quantityBoxValue.textContent = 0;
    quantityBoxValue.className = "quantity-value";
    quantityBoxValue.id = `${product.id}-count`;
    const quantityDecrease = quantityBox.appendChild(creatQuantityDecrease);
    quantityDecrease.id = product.id;
    quantityDecrease.className = "quantity-decrease";
    quantityDecrease.textContent = "-";
  });
}

// Product Quantity Management
function productCountIncrease(event) {
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
  const productId = event.target.id;
  const selectedProduct = shoppingCart.find((p) => p.id === productId);
  document.getElementById(`${productId}-count`).textContent =
    selectedProduct.productCount;
}
function getEventId(event) {
  return event.target.id;
}

// Cart Item Management
function addToShoppingCart(id) {
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
  const item = products.find((p) => p.id === id);
  const checkCart = shoppingCart.find((p) => p.id === id);
  if (!checkCart) {
    shoppingCart.push({
      ...item,
      productCount: 1,
    });
    localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
    const addBtn = document.querySelector(`.add-to-cart-btn[id="${id}"]`);
    addBtn.classList.replace("dis-block", "dis-none");
    const cartCount = Number(shoppingCart.length);
    myCartCartCount.textContent = cartCount;
  }
}

// Clear All Cart Items
function increaseButton(event) {
  const productId = event.target.id;
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
  const product = shoppingCart.find((p) => p.id === productId);
  product.productCount++;
  localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));

  document.getElementById(`${productId}-count`).textContent =
    product.productCount;
}
function decreaseButton(event) {
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
  const productId = event.target.id;
  const selectedProduct = shoppingCart.find((p) => p.id === productId);
  selectedProduct.productCount--;
  localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
  document.getElementById(`${productId}-count`).textContent =
    selectedProduct.productCount;
}
function productCountZero(event) {
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
  const productId = event.target.id;
  const selectedProduct = shoppingCart.find((p) => p.id === productId);
  if (selectedProduct && selectedProduct.productCount === 0) {
    // const productInCartContainer = cart.querySelector(`product-in-cart[id="${selectedProduct.id}"]`)
    // productInCartContainer.remove()
    const addBtn = document.querySelector(
      `.add-to-cart-btn[id="${productId}"]`,
    );
    addBtn.classList.replace("dis-none", "dis-block");
    const index = shoppingCart.findIndex((p) => p.id === selectedProduct.id);
    shoppingCart.splice(index, 1);
    localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
    const quantityBox = document.querySelector(
      `.quantity-box[id="${selectedProduct.id}"]`,
    );
    quantityBox.classList.replace("dis-flex", "dis-none");
    const cartCount = Number(shoppingCart.length);
    myCartCartCount.textContent = cartCount;
  }
}
function findQuantityBox(button) {
  const productCard = button.closest(".product");
  const quantityBox = productCard.querySelector(".quantity-box");
  quantityBox.classList.remove("dis-none");
  quantityBox.classList.add("dis-flex");
}

// Render Product Cards
allRedirectLinks = document.querySelectorAll(".product-detailes-link");
allRedirectLinks.forEach((link) => {
  link.addEventListener("click", () => {
    // adding selected product to local storage
    const productId = link.closest(".product").id;
    const selectedProduct = filteredProducts.find(
      (product) => product.id === productId,
    );
    localStorage.setItem("selectedProduct", JSON.stringify(selectedProduct));
    // set the URL search params
    const url = new URL(link.href);
    url.searchParams.set("product", selectedProduct.id);
    url.searchParams.set("name", selectedProduct.pName);
    link.href = url.href;
  });
});
window.addEventListener("pageshow", () => {
  // Restore cart count
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
  const newCartCount = shoppingCart.length || cartCount;
  myCartCartCount.textContent = newCartCount;

  // Find selected product card
  if (shoppingCart.length === 0) {
    const addButton = document.querySelectorAll(".add-to-cart-btn");
    const quantityBox = document.querySelectorAll(".quantity-box");
    addButton.forEach((button) => {
      button.classList.remove("dis-none");
      button.classList.add("dis-block");
    });
    quantityBox.forEach((box) => {
      box.classList.remove("dis-flex");
      box.classList.add("dis-none");
    });

    // const productCountElement = document.querySelectorAll(".quantity-value");
    // productCountElement.textContent = 0
  } else if (shoppingCart.length > 0) {
    shoppingCart.map((item) => {
      const productCard = document.getElementById(item.id);

      const addButton = productCard.querySelector(".add-to-cart-btn");
      const quantityBox = productCard.querySelector(".quantity-box");
      addButton.classList.remove("dis-block");
      addButton.classList.add("dis-none");

      quantityBox.classList.remove("dis-none");
      quantityBox.classList.add("dis-flex");
      const productCountElement = productCard.querySelector(
        `#${item.id}-count`,
      );
      productCountElement.textContent = item.productCount;
    });
  }
  const products = document.querySelectorAll(".product");
  products.forEach((product) => {
    const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
    const checkCart = shoppingCart.find((p) => p.id === product.id);
    if (!checkCart) {
      const productCard = document.getElementById(product.id);

      const addButton = productCard.querySelector(".add-to-cart-btn");
      const quantityBox = productCard.querySelector(".quantity-box");
      addButton.classList.remove("dis-none");
      addButton.classList.add("dis-block");

      quantityBox.classList.remove("dis-flex");
      quantityBox.classList.add("dis-none");
    }
  });
});

// Add to Cart Event Listener
allAddButtons = document.querySelectorAll(".add-to-cart-btn");
allAddButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    button.classList.add("dis-none");
    findQuantityBox(button);
    const id = getEventId(event);
    addToShoppingCart(id);
    productCountIncrease(event);
  });
});

// Increase Quantity Event Listener
allIncreaseBtns = document.querySelectorAll(".quantity-increase");
allDecreaseBtns = document.querySelectorAll(".quantity-decrease");
allIncreaseBtns.forEach((button) => {
  button.addEventListener("click", (event) => {
    increaseButton(event);
  });
});

// Decrease Quantity Event Listener
allDecreaseBtns.forEach((button) => {
  button.addEventListener("click", (event) => {
    decreaseButton(event);
    productCountZero(event);
  });
});

audioChip.addEventListener("click", () => {
  const otherChip = document.querySelectorAll(".chip, .active-chip");
  otherChip.forEach((chip) => {
    chip.classList.replace("active-chip", "chip");
  });
  audioChip.classList.replace("chip", "active-chip");
  filteredProducts = products.filter((p) => p.topTitle === "AUDIO");
  const productCards = document.querySelectorAll(".product");
  productCards.forEach((card) => {
    const product = products.find((p) => p.id === card.id);
    let isVisible;
    if (product.topTitle === "AUDIO") {
      isVisible = true;
    } else {
      isVisible = false;
    }
    card.classList.toggle("dis-none", !isVisible);
  });
  productsLength.textContent = filteredProducts.length;
  ifAllChip = false;
});
allChip.addEventListener("click", () => {
  const otherChip = document.querySelectorAll(".chip, .active-chip");
  otherChip.forEach((chip) => {
    chip.classList.replace("active-chip", "chip");
  });
  allChip.classList.replace("chip", "active-chip");
  filteredProducts = products;
  const productCards = document.querySelectorAll(".product");
  productCards.forEach((card) => {
    card.classList.remove("dis-none");
  });
  productsLength.textContent = filteredProducts.length;
});
lifestyleChip.addEventListener("click", () => {
  const otherChip = document.querySelectorAll(".chip, .active-chip");
  otherChip.forEach((chip) => {
    chip.classList.replace("active-chip", "chip");
  });
  lifestyleChip.classList.replace("chip", "active-chip");
  filteredProducts = products.filter((p) => p.topTitle === "LIFESTYLE");
  const productCards = document.querySelectorAll(".product");
  productCards.forEach((card) => {
    const product = products.find((p) => p.id === card.id);
    let isVisible;
    if (product.topTitle === "LIFESTYLE") {
      isVisible = true;
    } else {
      isVisible = false;
    }
    card.classList.toggle("dis-none", !isVisible);
  });
  productsLength.textContent = filteredProducts.length;
  ifAllChip = false;
});
footwearChip.addEventListener("click", () => {
  const otherChip = document.querySelectorAll(".chip, .active-chip");
  otherChip.forEach((chip) => {
    chip.classList.replace("active-chip", "chip");
  });
  footwearChip.classList.replace("chip", "active-chip");
  filteredProducts = products.filter((p) => p.topTitle === "FOOTWEAR");
  const productCards = document.querySelectorAll(".product");
  productCards.forEach((card) => {
    const product = products.find((p) => p.id === card.id);
    let isVisible;
    if (product.topTitle === "FOOTWEAR") {
      isVisible = true;
    } else {
      isVisible = false;
    }
    card.classList.toggle("dis-none", !isVisible);
  });
  productsLength.textContent = filteredProducts.length;
  ifAllChip = false;
});
accessoriesChip.addEventListener("click", () => {
  const otherChip = document.querySelectorAll(".chip, .active-chip");
  otherChip.forEach((chip) => {
    chip.classList.replace("active-chip", "chip");
  });
  accessoriesChip.classList.replace("chip", "active-chip");
  filteredProducts = products.filter((p) => p.topTitle === "ACCESSORIES");
  const productCards = document.querySelectorAll(".product");
  productCards.forEach((card) => {
    const product = products.find((p) => p.id === card.id);
    let isVisible;
    if (product.topTitle === "ACCESSORIES") {
      isVisible = true;
    } else {
      isVisible = false;
    }
    card.classList.toggle("dis-none", !isVisible);
  });
  productsLength.textContent = filteredProducts.length;
  ifAllChip = false;
});

searchBar.addEventListener("input", () => {
  const searchValue = searchBar.value.toLowerCase();
  console.log(filteredProducts);
  const searchedProducts = filteredProducts.filter((p) =>
    p.pName.toLowerCase().includes(searchValue),
  );
  
  const productCards = document.querySelectorAll(".product")
  productCards.forEach((card) => {
    const product = searchedProducts.find((p) => p.id === card.id)
    card.classList.toggle("dis-none", !product)
  })
});
