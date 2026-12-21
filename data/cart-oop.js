/*
  This file will hold the products we added to the cart
  after clicked "add to cart" button
*/

/*
  This is the updated version of "cart.js", but we
  converted into object oriented programming, which 
  requires us to hold all cart items inside "cartItems"
  and to use .this to access vars in the object and functions
*/

//put our object inside our function to avoid copying a pasting
function Cart(localStorageKey) {
  const cart = {
    cartItems: undefined,

    //Stores timeout IDs for the "Added to Cart" message, keyed by productId.
    // IMPORTANT:
    // This MUST live outside the function so it persists across multiple clicks.
    // Each time the user clicks "Add to Cart", we need access to the PREVIOUS
    // timeout so we can cancel it before starting a new one.
    addedMessageTimeouts: {},

    //method
    loadFromStorage() {
      this.cartItems = JSON.parse(localStorage.getItem(localStorageKey));
      console.log(`Current Cart:`);
      console.log(this.cartItems);

      if (this.cartItems === null) {
        console.log("Cart is empty: ADDING default items");
        this.cartItems = [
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
    },

    //method
    saveToStorage() {
      localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
    },

    //returns the exact object that matches productId
    //passed into the function
    getCartProduct(productId) {
      let matchingItem;

      //loop through every item in the cart array
      this.cartItems.forEach((cartItem) => {
        //Compare the productId passed into the function
        //with the productId STORED in the cart object
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        }
      });

      //if match was found, return that object
      //to later modify or something
      return matchingItem;
    },

    //method
    //adds to cart
    addToCart(productId) {
      let matchingItem = this.getCartProduct(productId);

      //quantity is based on the quantity drop down selector
      let selectorElement = document.querySelector(
        `.js-quantity-selector-${productId}`
      );
      let selectorValue = 1; //Number(selectorElement.value); FIX ME

      //will run if matchingItem has a value, wont run if its still undefined
      if (matchingItem) {
        matchingItem.quantity += selectorValue;
      } else {
        //did not find matching item, add to the cart
        this.cartItems.push({
          productId: productId,
          quantity: selectorValue,
          deliveryOptionId: "1", // Default shipping method
        });
      }

      //The next lines of code implement the "Added" message feature
      let messageElement = document.querySelector(
        `.js-added-to-cart-${productId}`
      );

      //show the "Added" message
      messageElement.classList.add("class-added");

      //if a timer already exist for this product, cancel it
      if (this.addedMessageTimeouts[productId]) {
        clearTimeout(this.addedMessageTimeouts[productId]);
      }

      //Create a new timer and store its reference if it doesnt exist
      this.addedMessageTimeouts[productId] = setTimeout(() => {
        messageElement.classList.remove("class-added");
      }, 1500);

      //this.function allows us to access the function inside the object
      this.saveToStorage();
    },

    //method
    removeFromCart(productId) {
      const newCart = [];

      /*
        Add all products in cart to "newCart"
        except for the product we want to remove
        "productId" param
      */
      this.cartItems.forEach((cartItem) => {
        if (cartItem.productId !== productId) {
          newCart.push(cartItem);
        }
      });

      //save the newCart into cart
      this.cartItems = newCart;

      this.saveToStorage();
    },

    //method
    //ON the header of checkout
    updateHeaderCartQuantity(element) {
      //update cart quantity
      /*
        Loops through each item,
        saves the quantity, and
        adds it to cartQuantity
    */

      //if cart is empty, set the icon to nothing
      if (this.cartItems.length === 0) {
        console.log("Cart Icon set to nothing");
        document.querySelector(`${element}`).innerHTML = "";
      } else {
        let cartQuantity = 0;

        this.cartItems.forEach((cartItem) => {
          cartQuantity += cartItem.quantity;
        });

        document.querySelector(`${element}`).innerHTML = cartQuantity;
      }

      this.saveToStorage();
    },

    //method
    //only returns current cart quantity
    cartQuantity() {
      let cartQuantity = 0;

      this.cartItems.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
      });

      return cartQuantity;
    },

    //method
    updateQuantity(productId, newQuantity) {
      let matchingItem = this.getCartProduct(productId);

      if (Number.isNaN(newQuantity) || newQuantity <= 0) {
        return;
      }

      if (!matchingItem) return;

      matchingItem.quantity = newQuantity;
      this.saveToStorage();
    },

    // Updates the delivery option for a specific item in the cart.
    // This runs when the user selects a shipping option in checkout.js.
    updateDeliveryOption(productId, newDeliveryOptionId) {
      // Loop through the cart to find the item that matches the productId.
      // We edit the object directly because cartItem is a reference to
      // the real object inside the cart array.
      let matchingItem = this.getCartProduct(productId);

      // Update this cart item's saved delivery option.
      // Example: change from "1" (free shipping) → "3" (express).
      matchingItem.deliveryOptionId = newDeliveryOptionId;

      // Save updated cart back to localStorage
      // so the user's choice stays even after refresh.
      this.saveToStorage();
    },
  };

  return cart;
}

//created two carts for teo different purposes,  but uses the same code
const cart = Cart("cart-oop");
const businessCart = Cart("cart-business");

//loads it onto the page
cart.loadFromStorage();
businessCart.loadFromStorage();

console.log(cart);
console.log(businessCart);
