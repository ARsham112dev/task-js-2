// Initialize cart variables
let subTotalPrice = 0;
let productInCartRemBtn;
let productInCartDiv;
let productInCartFooter;
let allRemBtns;
let isEmptyCart = true;

// Select DOM Elements
const myHeaderCartCount = document.getElementById("my-cart-number");
const wholeCartPrice = document.querySelector(".sub-total-price");
const subTotal = document.querySelector(".sub-total");

// Hide the subtotal section by default
subTotal.classList.add("dis-none");

const cartValueCount = document.getElementById("cart-value-number");
const cart = document.getElementById("cart");
const emptyState = document.querySelector(".empty-state");
const clearAllBtn = document.querySelector(".clear-all-btn");

// Hide the clear cart button by default
clearAllBtn.classList.add("dis-none");

// Render the Product Name in the Cart
function renderShoppedItemName(item, cartProductContainer) {
  const creatShoppedItemName = document.createElement("p");
  const shoppedItemName =
    cartProductContainer.appendChild(creatShoppedItemName);
  shoppedItemName.textContent = item.pName;
  shoppedItemName.className = "shopped-item-name";
}

// Render the Product Price in the Cart
function renderShoppedItemPrice(selectedProduct, productInCartDetails) {
  const creatShoppedItemPrice = document.createElement("p");
  const shoppedItemPrice = productInCartDetails.appendChild(
    creatShoppedItemPrice,
  );
  shoppedItemPrice.textContent = `$${selectedProduct.price}`;
  shoppedItemPrice.className = "shopped-item-price";
}

// Create the Remove Button for Each Cart Item
function renderShoppedItemRemBtn(selectedProduct, productInCartDetails) {
  const creatShoppedItemRemBtn = document.createElement("button");
  const shoppedItemRemBtn = productInCartDetails.appendChild(
    creatShoppedItemRemBtn,
  );
  shoppedItemRemBtn.textContent = "remove";
  shoppedItemRemBtn.id = selectedProduct.id;
  shoppedItemRemBtn.className = "shopped-item-btn";
}
 
// Render the Product Quantity in the Cart
function renderShoppedItemCount(selectedProduct, productInCartDetails) {
  const creatShoppedItemCount = document.createElement("p");
  const shoppedItemCount = productInCartDetails.appendChild(
    creatShoppedItemCount,
  );
  shoppedItemCount.textContent = selectedProduct.productCount;
  shoppedItemCount.id = selectedProduct.id;
  shoppedItemCount.className = "shopped-item-count";
}

// Render All Product Details in the Cart
function renderShoppedItemDetails(selectedProduct, cartProductContainer) {
  const creatProductInCartDetails = document.createElement("div");
  const productInCartDetails = cartProductContainer.appendChild(
    creatProductInCartDetails,
  );
  productInCartDetails.className = "shopped-item-details";

  renderShoppedItemPrice(selectedProduct, productInCartDetails);
  renderShoppedItemRemBtn(selectedProduct, productInCartDetails);
  renderShoppedItemCount(selectedProduct, productInCartDetails);
}

// Display the Cart and Subtotal Sections
function emptyStateHide() {
  clearAllBtn.classList.replace("dis-none", "dis-block");
  cart.classList.add("dir-column");
  subTotal.classList.replace("dis-none", "dis-flex");
}

// Update the Cart Item Count in the Header and Cart Page
function cartCountStatus(shoppingCart) {
  let cartCount = Number(shoppingCart.length);
  myHeaderCartCount.textContent = cartCount;
  cartValueCount.textContent = cartCount;
}

// Calculate and Display the Cart Subtotal
function subTotalPriceStatus(item) {
  subTotalPrice += item.price * item.productCount;
  wholeCartPrice.textContent = `$${subTotalPrice}`;
}

// Remove a Product's Container from the Cart DOM
function removeShoppedItemContainer(selectedProduct) {
  const shoppedItemContainer = cart.querySelector(
    `.shopped-item-container[id="${selectedProduct.id}"]`,
  );
  shoppedItemContainer.remove();
}

// Check Whether the Cart Is Empty and Update Its Display
function emptyShoppingCart() {
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];

  if (shoppingCart.length === 0) {
    subTotal.classList.replace("dis-flex", "dis-none");
    emptyState.classList.replace("dis-none", "dis-block");
    cart.classList.replace("dir-column", "dir-row");
    clearAllBtn.classList.replace("dis-block", "dis-none");
    isEmptyCart = true;
  }
}

// Remove a Selected Product from the Shopping Cart
function removeBtn(event) {
  const productId = event.target.id;
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
  const selectedProduct = shoppingCart.find((item) => item.id === productId);

  // Update the subtotal after removing the product
  subTotalPrice -= selectedProduct.price * selectedProduct.productCount;
  wholeCartPrice.textContent = `$${subTotalPrice}`;

  // Reset the product quantity
  selectedProduct.productCount = 0;

  // Find and remove the selected product from the cart array
  const index = shoppingCart.findIndex(
    (item) => item.id === selectedProduct.id,
  );
  shoppingCart.splice(index, 1);

  // Save the updated cart and refresh the cart count
  localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
  cartCountStatus(shoppingCart);

  // Remove the product element from the page
  removeShoppedItemContainer(selectedProduct);
}

// Render All Products Saved in the Shopping Cart
function showShoppedItems() {
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];

  shoppingCart.forEach((item) => {
    // Check whether the product already exists in the cart DOM
    const checkCart = cart.querySelector(
      `.shopped-item-container[id="${item.id}"]`,
    );

    if (!checkCart) {
      // Hide the empty state when the first product is added
      if (isEmptyCart) {
        emptyState.classList.add("dis-none");
        clearAllBtn.classList.add("dis-block");
        isEmptyCart = false;
      }

      // Display the cart layout and calculate the subtotal
      emptyStateHide();
      subTotalPriceStatus(item);
      cartCountStatus(shoppingCart);

      // Create the main container for the cart product
      const creatCartProductContainer = document.createElement("div");
      const cartProductContainer = cart.appendChild(creatCartProductContainer);
      cartProductContainer.className = "shopped-item-container";
      cartProductContainer.id = item.id;
      cartProductContainer.classList.add("dis-flex");

      // Render the product name and details
      renderShoppedItemName(item, cartProductContainer);
      renderShoppedItemDetails(item, cartProductContainer);
    }
  });
}

// Restore the Shopping Cart State When the Page Is Loaded or Restored
window.addEventListener("pageshow", () => {
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];

  // Update the Header Cart Count
  const cartCount = Number(shoppingCart.length);

  if (cartCount === 0) {
    myHeaderCartCount.textContent = 0;
  } else {
    myHeaderCartCount.textContent = cartCount;
  }

  // Render the Saved Cart Products
  showShoppedItems();

  // Select All Remove Buttons and Attach Click Events
  allRemBtns = document.querySelectorAll(".shopped-item-btn");

  allRemBtns.forEach((button) => {
    button.addEventListener("click", (event) => {
      removeBtn(event);
      emptyShoppingCart();
    });
  });
});

// Clear All Products from the Shopping Cart
clearAllBtn.addEventListener("click", () => {
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];

  // Reset the quantity of all products
  shoppingCart.forEach((item) => {
    item.productCount = 0;
  });

  // Remove all products from the shopping cart array
  shoppingCart.splice(0, shoppingCart.length);

  // Save the empty shopping cart to Local Storage
  localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));

  // Remove all product containers from the DOM
  const productCards = cart.querySelectorAll(".shopped-item-container");

  productCards.forEach((p) => {
    p.remove();
  });

  // Reset cart counts and subtotal
  const cartCount = Number(shoppingCart.length);
  subTotalPrice = 0;

  myHeaderCartCount.textContent = cartCount;
  cartValueCount.textContent = cartCount;

  // Restore the empty cart layout
  subTotal.classList.replace("dis-flex", "dis-none");
  clearAllBtn.classList.replace("dis-block", "dis-none");
  cart.classList.remove("dir-column");
  subTotal.classList.replace("dis-flex", "dis-none");
  emptyState.classList.replace("dis-none", "dis-block");

  isEmptyCart = true;
});
