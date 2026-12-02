let subTotalPrice = 0;
let productInCartRemBtn;
let productInCartDiv;
let productInCartFooter;
let allRemBtns;
let isEmptyCart = true;

const myHeaderCartCount = document.getElementById("my-cart-number");
const wholeCartPrice = document.querySelector(".sub-total-price");
const subTotal = document.querySelector(".sub-total");
subTotal.classList.add("dis-none");
const cartValueCount = document.getElementById("cart-value-number");
const cart = document.getElementById("cart");
const emptyState = document.querySelector(".empty-state");
const clearAllBtn = document.querySelector(".clear-all-btn");
clearAllBtn.classList.add("dis-none");

function renderShoppedItemName(item, cartProductContainer) {
  const creatShoppedItemName = document.createElement("p");
  const shoppedItemName =
    cartProductContainer.appendChild(creatShoppedItemName);
  shoppedItemName.textContent = item.pName;
  shoppedItemName.className = "shopped-item-name";
}
function renderShoppedItemPrice(selectedProduct, productInCartDetails) {
  const creatShoppedItemPrice = document.createElement("p");
  const shoppedItemPrice = productInCartDetails.appendChild(
    creatShoppedItemPrice,
  );
  shoppedItemPrice.textContent = `$${selectedProduct.price}`;
  shoppedItemPrice.className = "shopped-item-price";
}
function renderShoppedItemRemBtn(selectedProduct, productInCartDetails) {
  const creatShoppedItemRemBtn = document.createElement("button");
  const shoppedItemRemBtn = productInCartDetails.appendChild(
    creatShoppedItemRemBtn,
  );
  shoppedItemRemBtn.textContent = "remove";
  shoppedItemRemBtn.id = selectedProduct.id;
  shoppedItemRemBtn.className = "shopped-item-btn";
}
function renderShoppedItemCount(selectedProduct, productInCartDetails) {
  const creatShoppedItemCount = document.createElement("p");
  const shoppedItemCount = productInCartDetails.appendChild(
    creatShoppedItemCount,
  );
  shoppedItemCount.textContent = selectedProduct.productCount;
  shoppedItemCount.id = selectedProduct.id;
  shoppedItemCount.className = "shopped-item-count";
}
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
function emptyStateHide() {
  clearAllBtn.classList.replace("dis-none", "dis-block");
  cart.classList.add("dir-column");
  subTotal.classList.replace("dis-none", "dis-flex");
}
function cartCountStatus(shoppingCart) {
  let cartCount = Number(shoppingCart.length);
  myHeaderCartCount.textContent = cartCount;
  cartValueCount.textContent = cartCount;
}
function subTotalPriceStatus(item) {
  subTotalPrice += item.price * item.productCount;
  wholeCartPrice.textContent = `$${subTotalPrice}`;
}
function removeShoppedItemContainer(selectedProduct) {
  const shoppedItemContainer = cart.querySelector(`.shopped-item-container[id="${selectedProduct.id}"]`)
  shoppedItemContainer.remove()
}
function emptyShoppingCart(){
    const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
    if(shoppingCart.length === 0){
       subTotal.classList.replace("dis-flex", "dis-none")
       emptyState.classList.replace("dis-none", "dis-block")
       cart.classList.replace("dir-column", "dir-row")
       clearAllBtn.classList.replace("dis-block", "dis-none")
       isEmptyCart = true
    }

}
function removeBtn(event) {
  const productId = event.target.id;
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
  const selectedProduct = shoppingCart.find((item) => item.id === productId);
  subTotalPrice -= selectedProduct.price * selectedProduct.productCount;
  wholeCartPrice.textContent = `$${subTotalPrice}`;
  selectedProduct.productCount = 0;
  const index = shoppingCart.findIndex(
    (item) => item.id === selectedProduct.id,
  );
  shoppingCart.splice(index, 1);
  localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
  cartCountStatus(shoppingCart);
  removeShoppedItemContainer(selectedProduct)
}
function showShoppedItems() {
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
  shoppingCart.forEach((item) => {
    const checkCart = cart.querySelector(
      `.shopped-item-container[id="${item.id}"]`,
    );
    if (!checkCart) {
      if (isEmptyCart) {
        emptyState.classList.add("dis-none");
        clearAllBtn.classList.add("dis-block");
        isEmptyCart = false;
      }
      emptyStateHide();
      subTotalPriceStatus(item);
      cartCountStatus(shoppingCart);
      const creatCartProductContainer = document.createElement("div");
      const cartProductContainer = cart.appendChild(creatCartProductContainer);
      cartProductContainer.className = "shopped-item-container";
      cartProductContainer.id = item.id;
      cartProductContainer.classList.add("dis-flex");
      renderShoppedItemName(item, cartProductContainer);
      renderShoppedItemDetails(item, cartProductContainer);
    }
  });
}

window.addEventListener("pageshow", () => {
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];

  const cartCount = Number(shoppingCart.length);
  if (cartCount === 0) {
    myHeaderCartCount.textContent = 0;
  } else {
    myHeaderCartCount.textContent = cartCount;
  }
  showShoppedItems();
  allRemBtns = document.querySelectorAll(".shopped-item-btn");
  allRemBtns.forEach((button) => {
    button.addEventListener("click", (event) => {
      removeBtn(event);
      emptyShoppingCart()
    });
  });
});

clearAllBtn.addEventListener("click", () => {
  const shoppingCart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
  shoppingCart.forEach((item) => {
    item.productCount = 0
  })
  shoppingCart.splice(0, shoppingCart.length)
  localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart))
  const productCards = cart.querySelectorAll(".shopped-item-container")
  productCards.forEach((p) => {
    p.remove()
  })
  const cartCount = Number(shoppingCart.length)
  subTotalPrice = 0
  // cartCount = 0
  myHeaderCartCount.textContent = cartCount
  cartValueCount.textContent = cartCount
  subTotal.classList.replace("dis-flex", "dis-none")
  clearAllBtn.classList.replace("dis-block", "dis-none");
  cart.classList.remove("dir-column");
  subTotal.classList.replace("dis-flex", "dis-none");
  emptyState.classList.replace("dis-none", "dis-block")
  isEmptyCart = true
})
