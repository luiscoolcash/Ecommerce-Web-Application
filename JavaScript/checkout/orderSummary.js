import { cart } from "../../data/cart-class.js";
import { getProduct, loadProducts, products } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import {
  deliveryOptions,
  getDeliveryOption,
} from "../../data/deliveryOptions.js";
import { renderPaymentSummary } from "./paymentSummary.js";


export function renderOrderSummary() {
  console.log(`Cart after re-render`, cart.cartItems);

  // IMPORTANT:
  // This variable MUST be inside the render function.
  // Each render should start with a clean slate and rebuild the HTML from scratch.
  //
  // If this variable lived outside the function, it would keep old HTML between renders,
  // causing duplicated markup, broken DOM structure, and disappearing elements
  // (like radio buttons).
  //
  // Rendering should be a "pure" operation:
  // same cart data → same HTML output, every time.
  let cartSummaryHTML = "";

  cart.cartItems.forEach((cartItem) => {
    const productId = cartItem.productId; //save the id for the curret cartItem

    /*
    function to Loop in the product list to find a
    matching id as the one in the current
    cartItem
  */
    const matchingProduct = getProduct(productId);

    /*
    Every cart item stores which delivery option it is using
    (for example: "1", "2", or "3").

    Here we save that deliveryOptionId into a variable so we can
    look up the full deliveryOption object below.
  */
    const deliveryOptionId = cartItem.deliveryOptionId;

    //function from deliveryOptions.js
    let deliveryOption = getDeliveryOption(deliveryOptionId);

    /*
    Using the deliveryOption object we found above, will calculate the delivery date below
  */
    const today = dayjs();
    const deliveryDate = today.add(deliveryOption.deliveryDays, "days");
    const dateString = deliveryDate.format("dddd, MMMM D");

    cartSummaryHTML += `
    <div class="
      js-cart-item-container
      cart-item-container 
      js-cart-item-container-${matchingProduct.id}
    ">
      <div class="delivery-date">Delivery date: ${dateString}</div>

      <div class="cart-item-details-grid">
        <img
          class="product-image"
          src="${matchingProduct.image}"
        />

        <div class="cart-item-details">
          <div class="product-name">
            ${matchingProduct.name}
          </div>
          <div class="product-price">${matchingProduct.getPrice()}
          </div>
          <div class="product-quantity js-product-quantity-${
            matchingProduct.id
          }">
            <span> Quantity: <span class="quantity-label">${
              cartItem.quantity
            }</span> </span>

            <span class="
              update-quantity-link 
              link-primary
              js-update-link"
              
              data-product-id="${matchingProduct.id}"
            >
              Update
            </span>

            
            <input class="quantity-input"> 
            <span class="save-quantity-link link-primary js-save-link"
                  data-product-id="${matchingProduct.id}">Save</span>

            <span class="
              delete-quantity-link 
              link-primary 
              js-delete-link
              js-delete-link-${matchingProduct.id}"
              
              data-product-id="${matchingProduct.id}"
            >
              Delete
            </span>
          </div>
        </div>

        <div class="delivery-options">
          <div class="delivery-options-title">
            Choose a delivery option:
          </div>
          ${deliveryOptionsHTML(matchingProduct, cartItem)}
        </div>
      </div>
    </div>
  `;
  });

  //this function creates the html for the delivery options w/ updated dates and pricing
  function deliveryOptionsHTML(matchingProduct, cartItem) {
    let html = "";

    deliveryOptions.forEach((deliveryOption) => {
      //get the delivery date
      const today = dayjs();
      const deliveryDate = today.add(deliveryOption.deliveryDays, "days");
      const dateString = deliveryDate.format("dddd, MMMM D");

      let priceString = null;
      if (deliveryOption.priceCents === 0) {
        //free
        priceString = "FREE";
      } else {
        priceString = `${formatCurrency(deliveryOption.priceCents)}`;
      }

      // isChecked is a boolean : If this delivery option is the same as the one stored as the cart item
      /*
      Each deliveryOption in loop = a radio button
      cartItem.delveryOptionId = the saved choice
      isChecked = does this radio match the saved choice - true/false
    */
      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;
      //console.log(isChecked);
      html += `
      <div class="delivery-option js-delivery-option"
        data-product-id="${matchingProduct.id}"
        data-delivery-option-id="${deliveryOption.id}">
        <input
          type="radio"
          ${isChecked ? "checked" : ""}
          class="delivery-option-input"
          name="delivery-option-${matchingProduct.id}"
        />
        <div>
          <div class="delivery-option-date">${dateString}</div>
          <div class="delivery-option-price">${priceString}</div>
        </div>
      </div>
    `;
    });

    return html;
  }

  document.querySelector(".js-order-summary").innerHTML = cartSummaryHTML;

  
  const checkoutElement = ".js-checkout-quantity"; //FIXME - checkout -> cart
  //first load the checkout quantity when page first loads
  cart.updateHeaderCartQuantity(checkoutElement);

  //make the delete link interactive
  //add an event listner to each product "delete"
  document.querySelectorAll(".js-delete-link").forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.dataset.productId;
      console.log(`${productId} deleted`);
      cart.removeFromCart(productId); //deletes from cart

      renderOrderSummary();
      //cart.updateHeaderCartQuantity(checkoutElement);
      renderPaymentSummary();
    });
  });

  // Add an event listener to each delivery option block.
  // When the user clicks a delivery option (radio), we:
  // 1. Read which product this option belongs to (productId).
  // 2. Read which delivery option the user selected (deliveryOptionId).
  // 3. Update the cart with the new delivery option using updateDeliveryOption().
  // This keeps the user's selection saved in localStorage.
  document.querySelectorAll(".js-delivery-option").forEach((element) => {
    element.addEventListener("click", () => {
      //get ID of the product whose delivery option was clicked
      const productId = element.dataset.productId;

      //get the delivery option ID stored in the HTML dataset
      const deliveryOptionId = element.dataset.deliveryOptionId;

      //update this delivery option of this product in the cart
      cart.updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary(); //regenerates the page with updated deliveryOption
      renderPaymentSummary(); // regenerates the payment summary with updated shipping cost
    });
  });

  //making the update link interactive
  document.querySelectorAll(".js-update-link").forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.dataset.productId;
      console.log(`Updated product:${productId}, quantity`);

      const container = document.querySelector(
        `.js-cart-item-container-${productId}`
      );
      container.classList.add("is-editing-quantity");
    });
  });

  //after inputting a new Quantity and clicking save...
  document.querySelectorAll(".js-save-link").forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.dataset.productId;
      const container = document.querySelector(
        `.js-cart-item-container-${productId}`
      );

      //get the new input
      const input = container.querySelector(".quantity-input");
      const newQuantity = Number(input.value);

      if (Number.isNaN(newQuantity) || newQuantity <= 0) {
        alert("Please enter a valid number greater than 0");

        container.classList.remove("is-editing-quantity");
        return;
      }

      cart.updateQuantity(productId, newQuantity);
      renderOrderSummary();
      renderPaymentSummary();
    });
  });
}
