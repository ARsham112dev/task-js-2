// Products Data
import { products } from "./modules/products.js";

// Shopping Cart Variables
const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
let addToCartBtn;
let cartCount = Number(shoppingCart.length);
let allAddButtons;
let allIncreaseBtns;
let allDecreaseBtns;
let allRedirectLinks;

// DOM Elements
const productsSec = document.getElementById("products");
const myCartCartCount = document.getElementById("my-cart-number");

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

// Cart Price Management
// function cartPriceIncreas(event) {
//   const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
//   const productId = event.target.id;
//   const selectedProduct = shoppingCart.find((p) => p.id === productId);
//   subTotalPrice += selectedProduct.price;
//   subTotal.classList.add("dis-flex");
//   wholeCartPrice.textContent = `$${subTotalPrice}`;
// }

// function newCartPriceIncreas(product) {
//   subTotalPrice += product.price;
//   subTotal.classList.add("dis-flex");
//   wholeCartPrice.textContent = `$${subTotalPrice}`;
// }
// Cart Counter Management
// Cart Item Rendering
// function renderProductName(event) {
//   const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
//   const creatProductInCartName = document.createElement("p");
//   const productInCartName = productInCartDiv.appendChild(
//     creatProductInCartName,
//   );
//   const productId = event.target.id;
//   const selectedProduct = shoppingCart.find((p) => p.id === productId);
//   productInCartName.textContent = selectedProduct.pName;
//   productInCartName.className = "product-in-cart-name";
// }
// function renderCartItemFooter() {
//   const creatProductInCartfooter = document.createElement("div");
//   productInCartFooter = productInCartDiv.appendChild(creatProductInCartfooter);
//   productInCartFooter.className = "creat-product-in-cart-price-rem-div";
// }
// function renderCartItemBox(event) {
//   const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
//   const creatProductInCartDiv = document.createElement("div");
//   productInCartDiv = cart.appendChild(creatProductInCartDiv);
//   productInCartDiv.className = "product-in-cart";
//   const productId = event.target.id;
//   const selectedProduct = shoppingCart.find((p) => p.id == productId);
//   productInCartDiv.id = selectedProduct.id;
//   return productInCartDiv;
// }
// function renderCartItemPrice(event) {
//   const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
//   const creatProductInCartPrice = document.createElement("p");
//   const productInCartPrice = productInCartFooter.appendChild(
//     creatProductInCartPrice,
//   );
//   const productId = event.target.id;
//   const selectedProduct = shoppingCart.find((p) => p.id === productId);
//   productInCartPrice.textContent = `$${selectedProduct.price}`;
//   productInCartPrice.className = "creat-product-in-cart-price";
// }
// function renderCartItemRem(event) {
//   const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
//   const creatProductInCartRemBtn = document.createElement("button");
//   productInCartRemBtn = productInCartFooter.appendChild(
//     creatProductInCartRemBtn,
//   );
//   const productId = event.target.id;
//   const selectedProduct = shoppingCart.find((p) => p.id === productId);
//   productInCartRemBtn.textContent = "Remove";
//   productInCartRemBtn.id = selectedProduct.id;
//   productInCartRemBtn.className = "product-in-cart-btn";
// }
// function renderCartItemCount(event) {
//   const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
//   const creatCartItemCount = document.createElement("p");
//   const cartItemCount = productInCartFooter.appendChild(creatCartItemCount);
//   const productId = event.target.id;
//   const selectedProduct = shoppingCart.find((p) => p.id === productId);
//   cartItemCount.textContent = selectedProduct.productCount;
//   cartItemCount.id = `${productId}-cart-count`;
// }

// Cart Counter Decrease
// function shoppingCountDecrease() {
//   if (cartCount > 0) {
//     cartCount--;
//     // localStorage.setItem("cartCount", cartCount);
//     myCartCartCount.textContent = cartCount;
//     cartValueCount.textContent = cartCount;
//   }
// }

// // Cart Price Decrease
// // Remove Cart Item
// function cartItemRem(event) {
//   const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
//   shoppingCart.map((item) => {
//     const selectedProduct = shoppingCart.find((p) => p.id === item.id);
//     if (!selectedProduct) return;
//     const index = shoppingCart.findIndex((p) => p.id === selectedProduct.id);
//     shoppingCart.splice(index, 1);
//     localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
//     const productInCartContainer = document.querySelector(
//       `.product-in-cart[id="${item.id}"`,
//     );
//     const addBtn = document.querySelector(
//       `.add-to-cart-btn[id="${item.id}"]`,
//     );
//     const quantityContainer = document.querySelector(
//       `.quantity-box[id="${item.id}"]`,
//     );
//     quantityContainer.classList.replace("dis-flex", "dis-none");
//     productInCartContainer.remove();
//     addBtn.classList.replace("dis-none", "dis-block");
//     document.getElementById(`${item.id}-count`).textContent =
//       selectedProduct.productCount;
//     const cartCount = Number(shoppingCart.length);
//     cartValueCount.textContent = cartCount;
//     myCartCartCount.textContent = cartCount;
//   });
//   // const productId = event.target.id;
//   // const selectedProduct = shoppingCart.find((p) => p.id === productId);
//   // selectedProduct.productCount = 0;
//   // shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
//   // shoppingCart.forEach((p) => {
//   //   selectedProduct.productCount = 0;
//   //   const index = shoppingCart.findIndex((product) => product.id === p.id);
//   //   shoppingCart[index].shoppingCart.splice(index, 1);
//   //   let savedProduct = JSON.parse(localStorage.getItem("selectedProduct"));
//   //   if (savedProduct?.id === productId) {
//   //     savedProduct.productCount = 0;
//   //     localStorage.setItem("selectedProduct", JSON.stringify(savedProduct));
//   //     localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
//   //   }
//   // });
//   // const productInCartDiv = document.querySelector(
//   //   `.product-in-cart[id="${productId}"]`,
//   // );
//   // const addButton = document.querySelector(
//   //   `.add-to-cart-btn[id="${productId}"]`,
//   // );
//   // const productCard = addButton.closest(".product");
//   // const quantityBox = productCard.querySelector(".quantity-box");
//   // quantityBox.classList.remove("dis-flex");
//   // quantityBox.classList.add("dis-none");
//   // const button = document.querySelector(`.add-to-cart-btn[id=${productId}]`);
//   // button.classList.remove("dis-none");
//   // productInCartDiv.remove();
//   // const index = shoppingCart.findIndex((p) => p.id === productId);
//   // shoppingCart.splice(index, 1);
//   // localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
// }

// Empty Cart State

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

// function redirectRenderProductName(item) {
//   // const creatProductInCartName = document.createElement("p");
//   // const productInCartName = productInCartDiv.appendChild(
//   //   creatProductInCartName,
//   // );
//   // productInCartName.textContent = product.pName;
//   // productInCartName.className = "product-in-cart-name";
//   const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
//   const creatProductInCartName = document.createElement("p");
//   const productInCartName = productInCartDiv.appendChild(
//     creatProductInCartName,
//   );
//   const productId = item.id;
//   const selectedProduct = shoppingCart.find((p) => p.id === productId);
//   productInCartName.textContent = selectedProduct.pName;
//   productInCartName.className = "product-in-cart-name";
// }
// function redirectRenderCartItemBox(item) {
//   // const creatProductInCartDiv = document.createElement("div");
//   // productInCartDiv = cart.appendChild(creatProductInCartDiv);
//   // productInCartDiv.className = "product-in-cart";
//   // productInCartDiv.id = product.id;
//   // return productInCartDiv;
//   const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
//   const creatProductInCartDiv = document.createElement("div");
//   productInCartDiv = cart.appendChild(creatProductInCartDiv);
//   productInCartDiv.className = "product-in-cart";
//   const productId = item.id;
//   const selectedProduct = shoppingCart.find((p) => p.id == productId);
//   productInCartDiv.id = selectedProduct.id;
//   return productInCartDiv;
// }
// function redirectRenderCartItemPrice(item) {
//   const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
//   const creatProductInCartPrice = document.createElement("p");
//   const productInCartPrice = productInCartFooter.appendChild(
//     creatProductInCartPrice,
//   );
//   const productId = item.id;
//   const selectedProduct = shoppingCart.find((p) => p.id === productId);
//   productInCartPrice.textContent = `$${selectedProduct.price}`;
//   productInCartPrice.className = "creat-product-in-cart-price";
// }
// function redirectRenderCartItemRem(item) {
//   const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
//   const creatProductInCartRemBtn = document.createElement("button");
//   productInCartRemBtn = productInCartFooter.appendChild(
//     creatProductInCartRemBtn,
//   );
//   const productId = item.id;
//   const selectedProduct = shoppingCart.find((p) => p.id === productId);
//   productInCartRemBtn.textContent = "Remove";
//   productInCartRemBtn.id = selectedProduct.id;
//   productInCartRemBtn.className = "product-in-cart-btn";
// }
// function redirectRenderCartItemCount(item) {
//   const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
//   const creatCartItemCount = document.createElement("p");
//   const cartItemCount = productInCartFooter.appendChild(creatCartItemCount);
//   const productId = item.id;
//   const selectedProduct = shoppingCart.find((p) => p.id === productId);
//   cartItemCount.textContent = selectedProduct.productCount;
//   cartItemCount.id = `${productId}-cart-count`;
// }

// function restoreCartItem(item) {
//   redirectRenderCartItemBox(item);
//   redirectRenderProductName(item);
//   renderCartItemFooter();
//   redirectRenderCartItemPrice(item);
//   redirectRenderCartItemRem(item);
//   redirectRenderCartItemCount(item);
//   newCartPriceIncreas(item);
//   clearAllBtn.classList.add("dis-block");
//   emptyState.classList.remove("dis-flex");
//   emptyState.classList.add("dis-none");
//   cart.classList.remove("dir-row");
//   cart.classList.add("dir-column");
// }
// Render Product Cards
products.map((product) => {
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
  const productCardName = productDetailesLink.appendChild(creatProductCardName);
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
allRedirectLinks = document.querySelectorAll(".product-detailes-link");
allRedirectLinks.forEach((link) => {
  link.addEventListener("click", () => {
    // adding selected product to local storage
    const productId = link.closest(".product").id;
    const selectedProduct = products.find(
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
  console.log("shopp0", shoppingCart);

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
  const checkCart = shoppingCart.find((p) => p.id === product.id)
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
//   } else if (item.productCount === 0) {
//     console.log("000", item);

//     const productCard = document.getElementById(item.id);

//     const addButton = productCard.querySelector(".add-to-cart-btn");
//     const quantityBox = productCard.querySelector(".quantity-box");
//     addButton.classList.add("dis-block");
//     addButton.classList.remove("dis-none");

//     quantityBox.classList.remove("dis-flex");
//     quantityBox.classList.add("dis-none");

//     const productCountElement = productCard.querySelector(
//       `#${item.id}-count`,
//     );
//     productCountElement.textContent = item.productCount;
//   }

//   localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
// });
// });
// Add to Cart Event Listener
allAddButtons = document.querySelectorAll(".add-to-cart-btn");
allAddButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    button.classList.add("dis-none");
    findQuantityBox(button);
    const id = getEventId(event);
    addToShoppingCart(id);
    productCountIncrease(event);

    // renderCartItemBox(event);
    // renderProductName(event);
    // renderCartItemFooter();
    // renderCartItemPrice(event);
    // renderCartItemRem(event);
    // renderCartItemCount(event);
    // cartPriceIncreas(event);
  });
});

// Increase Quantity Event Listener
allIncreaseBtns = document.querySelectorAll(".quantity-increase");
allDecreaseBtns = document.querySelectorAll(".quantity-decrease");
allIncreaseBtns.forEach((button) => {
  button.addEventListener("click", (event) => {
    // const savedProduct = JSON.parse(localStorage.getItem("selectedProduct"));
    // savedProduct.productCount++;
    // localStorage.setItem("selectedProduct", JSON.stringify(savedProduct));
    increaseButton(event);
  });
});

// Decrease Quantity Event Listener
allDecreaseBtns.forEach((button) => {
  button.addEventListener("click", (event) => {
    decreaseButton(event);
    productCountZero(event);
    const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
  });
});

// Remove Item Event Listener
// cart.addEventListener("click", (event) => {
//   if (event.target.classList.contains("product-in-cart-btn")) {
//     cartItemRem(event);
//     cartPriceDecrease(event);

//     shoppingCountDecrease();
//     const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
//     const newCartCount = shoppingCart.length || cartCount;
//     if (newCartCount === 0 && cartCount === 0) {
//       emptyByRemBtn();
//     }
//   }
// });

// Clear All Event Listener
// clearAllBtn.addEventListener("click", () => {
//   emptyCartByClearBtn();
// });
