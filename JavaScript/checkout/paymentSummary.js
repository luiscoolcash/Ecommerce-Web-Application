import { cart } from "../../data/cart-class.js";
import { getDeliveryOption } from "../../data/deliveryOptions.js";
import { getProduct } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import { addOrder } from "../../data/ordersData.js";

export function renderPaymentSummary() {
  let productPriceCents = 0;
  let shippingPriceCents = 0;

  cart.cartItems.forEach((cartItem) => {
    //sum up the total product cost
    const product = getProduct(cartItem.productId);
    productPriceCents += product.priceCents * cartItem.quantity;

    //sum up the total shipping cost
    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
    shippingPriceCents += deliveryOption.priceCents;
  });

  //calculate the tax cost
  const totalBeforeTaxCents = productPriceCents + shippingPriceCents;
  const taxCents = totalBeforeTaxCents * 0.1;
  const totalCents = totalBeforeTaxCents + taxCents;

  //generate the html for payment summary
  const paymentSummaryHTML = `
    <div class="payment-summary-title">Order Summary</div>

      <div class="payment-summary-row">
        <div>Items (${cart.cartQuantity()}):</div>
        <div class="payment-summary-money">$${formatCurrency(
          productPriceCents
        )}</div>
      </div>

      <div class="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div class="payment-summary-money">$${formatCurrency(
          shippingPriceCents
        )}</div>
      </div>

      <div class="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div class="payment-summary-money">$${formatCurrency(
          totalBeforeTaxCents
        )}</div>
      </div>

      <div class="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div class="payment-summary-money">$${formatCurrency(taxCents)}</div>
      </div>

      <div class="payment-summary-row total-row">
        <div>Order total:</div>
        <div class="payment-summary-money">$${formatCurrency(totalCents)}</div>
      </div>

      <button class="place-order-button button-primary js-place-order">
        Place your order
      </button>
  `;

  //put html on screen
  document.querySelector(".js-payment-summary").innerHTML = paymentSummaryHTML;

  //Place order, then add to orders
  document
    .querySelector(".js-place-order")
    .addEventListener("click", async () => {
      try {
        //waits for promise to finish before going to next line
        const response = await fetch("https://supersimplebackend.dev/orders", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            cart: cart,
          }),
        });

        //waits for promise to finish before going to next line
        const order = await response.json(); //gives data which is the ordered created by the backend

        console.log(order);
        addOrder(order); //add the order to order array in orders.js
      } catch (error) {
        console.log("Unexpected Error. try again later");
      }

      //changes url on page to "orders.html" filepath and loads it on website
      window.location.href = "orders.html";
    });
}
