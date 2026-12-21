/*
  This file will hold the products we added to the cart
  after clicked "add to cart" button
*/
export let cart;

loadFromStorage();

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem("cart"));
  console.log(`Current Cart OLD:`);
  console.log(cart);

  if (cart === null) {
    console.log("Cart is empty: ADDING default items");
    cart = [
      {
        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 2,
        deliveryOptionId: "3",
      },
      {
        productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 1,
        deliveryOptionId: "2",
      },
    ];
  }
}

function saveToStorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

//returns the exact object that matches productId
//passed into the function
function getCartProduct(productId) {
  let matchingItem;

  //loop through every item in the cart array
  cart.forEach((cartItem) => {
    //Compare the productId passed into the function
    //with the productId STORED in the cart object
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  //if match was found, return that object
  //to later modify or something
  return matchingItem;
}

//Stores timeout IDs for the "Added to Cart" message, keyed by productId.
// IMPORTANT:
// This MUST live outside the function so it persists across multiple clicks.
// Each time the user clicks "Add to Cart", we need access to the PREVIOUS
// timeout so we can cancel it before starting a new one.
// refer to lines 68-83
const addedMessageTimeouts = {};

//adds to cart
export function addToCart(productId) {
  let matchingItem = getCartProduct(productId);

  //quantity is based on the quantity drop down selector
  let selectorElement = document.querySelector(
    `.js-quantity-selector-${productId}`
  );
  let selectorValue = Number(selectorElement.value);

  //will run if matchingItem has a value, wont run if its still undefined
  if (matchingItem) {
    matchingItem.quantity += selectorValue;
  } else {
    //did not find matching item, add to the cart
    cart.push({
      productId: productId,
      quantity: selectorValue,
      deliveryOptionId: "1", // Default shipping method
    });
  }

  //The next lines of code implement the "Added" message feature
  let messageElement = document.querySelector(`.js-added-to-cart-${productId}`);

  //show the "Added" message
  messageElement.classList.add("class-added");

  //if a timer already exist for this product, cancel it
  if (addedMessageTimeouts[productId]) {
    clearTimeout(addedMessageTimeouts[productId]);
  }

  //Create a new timer and store its reference if it doesnt exist
  addedMessageTimeouts[productId] = setTimeout(() => {
    messageElement.classList.remove("class-added");
  }, 1500);

  saveToStorage();
}

export function removeFromCart(productId) {
  const newCart = [];

  /*
    Add all products in cart to "newCart"
    except for the product we want to remove
    "productId" param
  */
  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }
  });

  //save the newCart into cart
  cart = newCart;

  saveToStorage();
}

//ON the header of checkout
export function updateHeaderCartQuantity(element) {
  //update cart quantity
  /*
      Loops through each item,
      saves the quantity, and
      adds it to cartQuantity
  */

  //if cart is empty, set the icon to nothing
  if (cart.length === 0) {
    console.log("Cart Icon set to nothing");
    document.querySelector(`${element}`).innerHTML = "";
  } else {
    let cartQuantity = 0;

    cart.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
    });

    document.querySelector(`${element}`).innerHTML = cartQuantity;
  }

  saveToStorage();
}

//only returns current cart quantity
export function cartQuantity() {
  let cartQuantity = 0;

  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  return cartQuantity;
}

export function updateQuantity(productId, newQuantity) {
  let matchingItem = getCartProduct(productId); //refer to line 32

  if (Number.isNaN(newQuantity) || newQuantity <= 0) {
    return;
  }

  if (!matchingItem) return;

  matchingItem.quantity = newQuantity;
  saveToStorage();
}

// Updates the delivery option for a specific item in the cart.
// This runs when the user selects a shipping option in checkout.js.
export function updateDeliveryOption(productId, newDeliveryOptionId) {
  // Loop through the cart to find the item that matches the productId.
  // We edit the object directly because cartItem is a reference to
  // the real object inside the cart array.
  let matchingItem = getCartProduct(productId);

  // Update this cart item's saved delivery option.
  // Example: change from "1" (free shipping) → "3" (express).
  matchingItem.deliveryOptionId = newDeliveryOptionId;

  // Save updated cart back to localStorage
  // so the user's choice stays even after refresh.
  saveToStorage();
}
