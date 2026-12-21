//checkout.js acts like a control center for
//rendering code from orderSummary and paymentSummary

import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { renderCheckoutHeader } from "./checkout/checkoutHeader.js";
import { loadProducts, loadProductsFetch } from "../data/products.js";
import { loadCartFetch } from "../data/cart-class.js";
import "../data/cart-class.js";
import { renderAmazonHeader } from "./shared/amazonHeader.js";
//import "../data/backend-practice.js";
//import "../data/car.js"; Class practice file

async function loadPage() {
  console.log("--Load page--");

  try {
    // wait for functions to get response from backened
    await loadProductsFetch();
    await loadCartFetch();

    //if functions above have issues, itll run catch
  } catch (error) {
    console.log("Unexpected error. Please try again later");
  }

  // Next Step - runs after functions FINISH
  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();
}
loadPage();

/*
  -- OLD VERSION --

  1. Promise.all starts both request at the same time
  2. Promise.all will WAIT until both promises are finshed
  3. .then() runs

Promise.all([loadProductsFetch(), loadCartFetch()]).then(() => {
  //final step
  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();
});
*/

//promise allows the products to load first before rendering
/*

Promise that will load backened stuff one at a time

new Promise((resolve) => {
  //start the promise

  loadProducts(() => {
    //finshed loading
    resolve();
  });
})
  .then(() => {
    //next step
    return new Promise((resolve) => {
      loadCart(() => {
        resolve();
      });
    });
  })
  .then(() => {
    //final step
    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();
  });
  */

/*
loadProducts(() => {
  loadCart(() => {
    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();
  });
});
*/
